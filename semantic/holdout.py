"""Encode only the held-back queries against the frozen Phase 03 indexes."""
import csv
import json

import numpy as np

from download import ROOT, MODELS, prepare
from encode import Encoder, digest, write_json

if __name__ == "__main__":
    frozen = json.loads((ROOT / "data/freeze.json").read_text(encoding="utf-8"))
    for path, expected in frozen["sha256"].items():
        if digest(ROOT / path) != expected:
            raise ValueError(f"Geänderte Eingabe: {path}")
    with (ROOT / "data/holdout.tsv").open(encoding="utf-8", newline="") as stream:
        cases = list(csv.DictReader(stream, delimiter="\t"))
    manifest = {"queries": [case["id"] for case in cases], "sha256": {}}
    for name in MODELS:
        encoder = Encoder(name, prepare(name))
        vectors = [encoder.query(case["query"]) for case in cases]
        path = ROOT / "data/vectors" / name / "holdout.f32"
        np.asarray(vectors, dtype="<f4").tofile(path)
        manifest["sha256"][name] = digest(path)
        print(name, len(vectors), flush=True)
        del encoder
    write_json(ROOT / "data/vectors/holdout.json", manifest)
