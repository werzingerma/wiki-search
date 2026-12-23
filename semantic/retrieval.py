"""Rebuild only the two experimental passage indexes and the new query vectors."""
import csv
import json
from time import perf_counter
from unittest.mock import patch

import numpy as np

import encode
from encode import Encoder, ROOT, digest, prepare, write_json


def build():
    encoder = Encoder("gemma", prepare("gemma"))
    folder = ROOT / "data/vectors/retrieval"
    folder.mkdir(exist_ok=True)
    corpus = ROOT / "data/corpus.json"
    cases = ROOT / "data/transfer.tsv"
    docs = json.loads(corpus.read_text(encoding="utf-8"))
    original = json.loads((folder.parent / "gemma/index.json").read_text(encoding="utf-8"))
    config = {"revision": encoder.model["revision"], "dimensions": encoder.model["dimensions"]}
    if any(original[key] != value for key, value in config.items()):
        raise ValueError("Andere Modellversion")
    with cases.open(encoding="utf-8", newline="") as stream:
        questions = list(csv.DictReader(stream, delimiter="\t"))
    config["queries"] = [q["id"] for q in questions]
    np.asarray([encoder.query(q["query"]) for q in questions], dtype="<f4").tofile(folder / "transfer.f32")
    for window, overlap in [(48, 8), (96, 0)]:
        key = f"w{window}o{overlap}"
        chunks, counts = [], {}
        start = perf_counter()
        # Keep the frozen encoder and change only its two passage parameters.
        with patch.multiple(encode, WINDOW=window, OVERLAP=overlap):
            for doc in docs:
                before = len(chunks)
                chunks.extend(encoder.passages(doc))
                counts[doc["id"]] = len(chunks) - before
        print(key, len(chunks), "passages", round(perf_counter()-start, 2), "s", flush=True)
        np.asarray(chunks, dtype="<f4").tofile(folder / (key + ".f32"))
        config[key] = {"window": window, "overlap": overlap, "documents": counts}
    config["sha256"] = {p.name: digest(p) for p in (corpus, cases, *sorted(folder.glob("*.f32")))}
    write_json(folder / "index.json", config)


if __name__ == "__main__":
    build()
