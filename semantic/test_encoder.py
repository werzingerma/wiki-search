"""Optional local smoke test against the checked-in vectors, without downloads."""
import csv
import json
import unittest

import numpy as np

from encode import Encoder, ROOT
from download import MODELS, prepare


class EncoderTest(unittest.TestCase):
    def test_real_model_vectors(self):
        with (ROOT / "data/dev.tsv").open(encoding="utf-8", newline="") as stream:
            cases = list(csv.DictReader(stream, delimiter="\t"))
        docs = json.loads((ROOT / "data/corpus.json").read_text(encoding="utf-8"))
        for name, config in MODELS.items():
            with self.subTest(model=name):
                folder = ROOT / "data/vectors" / name
                meta = json.loads((folder / "index.json").read_text(encoding="utf-8"))
                encoder = Encoder(name, prepare(name))
                stored = np.fromfile(folder / "dev.f32", "<f4").reshape(-1, config["dimensions"])
                for i in [0, 17, 99]:
                    self.assertGreater(float(stored[i] @ encoder.query(cases[i]["query"])), 0.999)
                with self.assertRaises(ValueError):
                    encoder.query("  ")
                with self.assertRaises(ValueError):
                    encoder.query("Modell " * 200)
                rows = np.fromfile(folder / "documents.f32", "<f4").reshape(-1, config["dimensions"])
                # Check both ends of a long article, including the last overlapping window.
                vectors = list(encoder.passages(docs[0]))
                self.assertEqual(len(vectors), meta["documents"][docs[0]["id"]])
                for i in [0, len(vectors) - 1]:
                    self.assertGreater(float(rows[i] @ vectors[i]), 0.999)
                del encoder


if __name__ == "__main__":
    unittest.main()
