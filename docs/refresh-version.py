"""Generate a stable content-based worker cache version before publishing."""
from hashlib import sha256
from pathlib import Path
import re

root = Path(__file__).resolve().parent
worker = root / "sw.js"
source = worker.read_text(encoding="utf-8")
template, count = re.subn(r'^const BUILD = "[^"]+";', 'const BUILD = "BUILD";', source, count=1, flags=re.M)
if count != 1:
    raise SystemExit("Service worker BUILD constant not found.")
digest = sha256(template.encode("utf-8"))
for name in ("index.html", "manifest.json", "icon-192.png", "icon-512.png", "apple-touch-icon.png"):
    digest.update(name.encode("utf-8"))
    digest.update((root / name).read_bytes())
version = digest.hexdigest()[:16]
worker.write_text(template.replace('const BUILD = "BUILD";', f'const BUILD = "{version}";', 1), encoding="utf-8")
print("Bow & Arrow build:", version)
