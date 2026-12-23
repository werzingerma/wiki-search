"""Build the external term vectors without changing the existing experiment."""
import csv
import numpy as np

from download import ROOT, prepare
from encode import Encoder, digest, write_json

if __name__ == "__main__":
    source = ROOT / "data/final.tsv"
    output = ROOT / "data/vectors/gemma/final.f32"
    encoder = Encoder("gemma", prepare("gemma"))
    with source.open(encoding="utf-8", newline="") as stream:
        cases = list(csv.DictReader(stream, delimiter="\t"))
    queries = [encoder.query(case["query"]) for case in cases]
    np.asarray(queries, dtype="<f4").tofile(output)
    write_json(ROOT / "data/vectors/final.json", {
        "revision": encoder.model["revision"], "source": digest(source),
        "queries": [q["id"] for q in cases], "sha256": digest(output)
    })
