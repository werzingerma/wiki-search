"""Build the frozen retrieval vectors or embed one local query on the CPU."""
import argparse
import csv
import hashlib
import json
import math
import platform
import re
import sys
import time

import numpy as np
import onnxruntime as ort
import psutil
from tokenizers import Tokenizer

from download import MODELS, ROOT, prepare

WINDOW, OVERLAP, TITLE_LIMIT, QUERY_LIMIT = 96, 16, 24, 128


class Encoder:
    def __init__(self, name, folder):
        self.model = MODELS[name]
        self.tokenizer = Tokenizer.from_file(str(folder / "tokenizer.json"))
        # MiniLM's tokenizer otherwise silently drops the end of long articles.
        self.tokenizer.no_truncation()
        self.tokenizer.no_padding()
        options = ort.SessionOptions()
        options.intra_op_num_threads = 4
        options.inter_op_num_threads = 1
        self.session = ort.InferenceSession(
            str(folder / "onnx/model_quantized.onnx"), sess_options=options,
            providers=["CPUExecutionProvider"],
        )
        self.start, self.end = self.tokenizer.encode("").ids
        self.inputs = [item.name for item in self.session.get_inputs()]
        self.pooled = any(item.name == "sentence_embedding" for item in self.session.get_outputs())

    def ids(self, text):
        return self.tokenizer.encode(text, add_special_tokens=False).ids

    def embed(self, tokens):
        ids = np.array([[self.start, *tokens, self.end]], dtype=np.int64)
        if ids.size > QUERY_LIMIT:
            raise ValueError(f"Maximal {QUERY_LIMIT} Tokens einschließlich Präfix und Sonderzeichen")
        inputs = {"input_ids": ids, "attention_mask": np.ones_like(ids),
                  "token_type_ids": np.zeros_like(ids)}
        # One unpadded sequence at a time, so every position belongs to the mean.
        output = "sentence_embedding" if self.pooled else "last_hidden_state"
        features = self.session.run([output], {key: inputs[key] for key in self.inputs})[0][0]
        vector = features if self.pooled else features.mean(axis=0)
        norm = np.linalg.norm(vector)
        if vector.shape != (self.model["dimensions"],) or not np.isfinite(norm) or norm == 0:
            raise ValueError("Ungültige Einbettung")
        return vector / norm

    def query(self, text):
        if not text.strip():
            raise ValueError("Leere Anfrage")
        return self.embed(self.ids(self.model["query"] + text.strip()))

    def passages(self, doc):
        header = doc["title"]
        if doc.get("name", header) != header:
            header += " " + doc["name"]
        separator = self.ids(self.model.get("separator", ""))
        prefix = self.ids(self.model["passage"] + header)[:TITLE_LIMIT - len(separator)] + separator
        body = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", doc["body"])
        summary = doc["summary"]
        if not doc["body"].startswith(summary):
            body = summary + "\n" + body
        words = self.ids(body)
        for start in range(0, len(words), WINDOW - OVERLAP):
            yield self.embed(prefix + words[start:start + WINDOW])
            if start + WINDOW >= len(words):
                break


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def elapsed(start):
    return (time.perf_counter() - start) * 1000


def write_json(path, obj):
    path.write_text(json.dumps(obj, indent=2, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")


def build(name, encoder, folder, load_ms):
    output = ROOT / "data/vectors" / name
    output.mkdir(parents=True, exist_ok=True)
    corpus = ROOT / "data/corpus.json"
    development = ROOT / "data/dev.tsv"
    docs = json.loads(corpus.read_text(encoding="utf-8"))
    with development.open(encoding="utf-8", newline="") as stream:
        cases = list(csv.DictReader(stream, delimiter="\t"))
    chunks = []
    counts = {}
    start = time.perf_counter()
    for doc in docs:
        before = len(chunks)
        chunks.extend(encoder.passages(doc))
        counts[doc["id"]] = len(chunks) - before
    index_ms = elapsed(start)
    queries, durations = [], []
    for case in cases:
        start = time.perf_counter()
        queries.append(encoder.query(case["query"]))
        durations.append(elapsed(start))
    for file, vectors in [("documents.f32", chunks), ("dev.f32", queries)]:
        np.asarray(vectors, dtype="<f4").tofile(output / file)
    write_json(output / "index.json", {
        "model": name, "revision": MODELS[name]["revision"],
        "dimensions": MODELS[name]["dimensions"], "window": WINDOW, "overlap": OVERLAP,
        "titleLimit": TITLE_LIMIT, "maxLength": QUERY_LIMIT,
        "documents": counts, "queries": [q["id"] for q in cases],
        "sha256": {p.name: digest(p) for p in (corpus, development,
                   output / "documents.f32", output / "dev.f32")},
    })
    durations.sort()
    profile = {
        "python": platform.python_version(), "system": platform.system(),
        "cpuThreads": 4, "provider": "CPUExecutionProvider",
        "modelBytes": sum((folder / f).stat().st_size for f in MODELS[name]["files"]),
        "loadMs": round(load_ms, 2), "indexMs": round(index_ms, 2),
        "queries": len(durations), "passages": len(chunks),
        "rssAfterQueries": psutil.Process().memory_info().rss,
        "p50Ms": round(durations[math.ceil(0.50 * len(durations)) - 1], 3),
        "p95Ms": round(durations[math.ceil(0.95 * len(durations)) - 1], 3),
    }
    write_json(ROOT / ".local" / (name + "-profile.json"), profile)
    print(name, profile, flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("model", choices=MODELS)
    parser.add_argument("--query", action="store_true", help="Eine Frage als UTF-8 von stdin lesen")
    args = parser.parse_args()
    folder = prepare(args.model)
    start = time.perf_counter()
    encoder = Encoder(args.model, folder)
    if args.query:
        question = sys.stdin.buffer.read().decode("utf-8")
        print(json.dumps(encoder.query(question).tolist()))
    else:
        build(args.model, encoder, folder, elapsed(start))
