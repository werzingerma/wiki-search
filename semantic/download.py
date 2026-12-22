"""Download pinned ONNX models. No login, model code or query data needed."""
import argparse
import hashlib
import json
import shutil
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MODELS = json.loads((ROOT / "semantic/models.json").read_text(encoding="utf-8"))
CACHE = ROOT / ".local/models"


def verify(path, expected):
    with path.open("rb") as stream:
        if hashlib.file_digest(stream, "sha256").hexdigest() != expected:
            raise ValueError(f"Unerwartete Prüfsumme für {path}")


def prepare(name, download=False):
    model = MODELS[name]
    folder = CACHE / name / model["revision"]
    for file, digest in model["files"].items():
        path = folder / file
        if not path.is_file():
            if not download:
                raise FileNotFoundError(f"Bitte zuerst python semantic/download.py {name} ausführen.")
            path.parent.mkdir(parents=True, exist_ok=True)
            temp = path.with_suffix(path.suffix + ".part")
            url = f'https://huggingface.co/{model["repo"]}/resolve/{model["revision"]}/{file}'
            print("Download", name, file, flush=True)
            try:
                with urllib.request.urlopen(url, timeout=90) as source, temp.open("wb") as target:
                    shutil.copyfileobj(source, target)
                verify(temp, digest)
                temp.replace(path)
            finally:
                temp.unlink(missing_ok=True)
        else:
            verify(path, digest)
    return folder


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("model", nargs="?", choices=MODELS)
    args = parser.parse_args()
    for name in [args.model] if args.model else MODELS:
        prepare(name, download=True)
        print(name, "OK", flush=True)
