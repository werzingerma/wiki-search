"""Compute scores for fixed candidate lists or one query on the local CPU."""
import argparse
import csv
import hashlib
import json
import math
import re
import subprocess
import sys
import time

import numpy as np
import onnxruntime as ort
from tokenizers import Tokenizer

from download import MODELS, ROOT, prepare
from encode import Encoder, digest, write_json

CONFIG = ROOT / "semantic/reranker.json"
CORPUS = ROOT / "data/corpus.json"
LIMIT = 256


def model_files(download=False):
    # Reuse the frozen download and integrity checks without adding another embedding model.
    MODELS["reranker"] = json.loads(CONFIG.read_text(encoding="utf-8"))
    try:
        return prepare("reranker", download=download)
    finally:
        del MODELS["reranker"]


def encode_probe():
    source = ROOT / "data/probe.tsv"
    with source.open(encoding="utf-8", newline="") as stream:
        cases = list(csv.DictReader(stream, delimiter="\t"))
    encoder = Encoder("gemma", prepare("gemma"))
    path = ROOT / "data/vectors/gemma/probe.f32"
    np.asarray([encoder.query(c["query"]) for c in cases], dtype="<f4").tofile(path)
    write_json(ROOT / "data/vectors/probe.json", {
        "source": digest(source), "queries": [c["id"] for c in cases],
        "sha256": {"gemma": digest(path)},
    })


def passage(doc):
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", doc["body"])
    return doc["title"] + "\n" + text


class Reranker:
    def __init__(self):
        folder = model_files()
        self.tokenizer = Tokenizer.from_file(str(folder / "tokenizer.json"))
        self.tokenizer.no_padding()
        self.tokenizer.enable_truncation(max_length=LIMIT, strategy="only_second")
        options = ort.SessionOptions()
        options.intra_op_num_threads = 4
        options.inter_op_num_threads = 1
        self.session = ort.InferenceSession(str(folder / "onnx/model_quint8_avx2.onnx"),
                                            sess_options=options, providers=["CPUExecutionProvider"])
        self.texts = {d["id"]: passage(d) for d in json.loads(CORPUS.read_text(encoding="utf-8"))}

    def score(self, query, doc_id):
        pair = self.tokenizer.encode(query, self.texts[doc_id])
        ids = np.array([pair.ids], dtype=np.int64)
        output = self.session.run(["logits"], {"input_ids": ids, "attention_mask": np.ones_like(ids)})
        value = float(output[0][0, 0])
        if not math.isfinite(value):
            raise ValueError("Ungültiger Modellwert")
        return value

    def scores(self, row):
        if len(row["ids"]) < 2:
            return {}
        return {doc: self.score(row["query"], doc) for doc in row["ids"]}


def measure():
    encode_probe()
    raw = subprocess.check_output(["node", "scripts/rerank-input.js"], cwd=ROOT)
    rows = json.loads(raw)
    start = time.perf_counter()
    model = Reranker()
    load_ms = 1000 * (time.perf_counter() - start)
    warmup = next(row for row in rows if len(row["ids"]) >= 2)
    model.scores(warmup)
    scores, times = {}, []
    for row in rows:
        start = time.perf_counter()
        values = model.scores(row)
        if values:
            times.append((time.perf_counter() - start) * 1000)
        scores[row["id"]] = values
    write_json(ROOT / "data/rerank-scores.json", {
        "config": digest(CONFIG), "corpus": digest(CORPUS),
        "inputs": hashlib.sha256(raw).hexdigest(),
        "maxTokens": LIMIT, "scores": scores,
    })
    times.sort()
    profile = {"loadMs": round(load_ms, 1), "queries": len(times),
               "pairs": sum(len(values) for values in scores.values()),
               "p50Ms": round(times[math.ceil(0.5 * len(times)) - 1], 1),
               "p95Ms": round(times[math.ceil(0.95 * len(times)) - 1], 1)}
    write_json(ROOT / ".local/rerank-profile.json", profile)
    print(profile)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--download", action="store_true")
    mode.add_argument("--query", action="store_true")
    args = parser.parse_args()
    if args.download:
        model_files(download=True)
    elif args.query:
        print(json.dumps(Reranker().scores(json.load(sys.stdin.buffer))))
    else:
        measure()
