"""Optional check with the pinned local ONNX model, never downloads."""
import json
import unittest

from rerank import Reranker, ROOT


class RerankTest(unittest.TestCase):
    def test_scoring(self):
        model = Reranker()
        saved = json.loads((ROOT / "results/rerank.json").read_text(encoding="utf-8"))
        self.assertEqual(model.scores({"ids": []}), {})
        for split, index in [("holdout", 18), ("probe", 2), ("dev", 24)]:
            row = saved[split]["details"][index]
            actual = model.scores(row)
            self.assertEqual(set(actual), set(row["ids"]))
            self.assertEqual(max(actual, key=actual.get), max(row["scores"], key=row["scores"].get))


if __name__ == "__main__":
    unittest.main()
