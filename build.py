"""Build a runtime-only ZIP from the readable extension sources."""
from pathlib import Path
import json
import subprocess
import zipfile

root = Path(__file__).resolve().parent
manifest = json.loads((root / "manifest.json").read_text())
files = ['a.html', 'a.js', 'manifest.json', 'p.html', 'p.js', 's.js', 's.png']
terser = root / "node_modules/terser/bin/terser"
if not terser.exists():
    raise SystemExit("Install Terser as described in DEVELOPMENT.md.")
out = root / "dist" / f"{manifest['name']}-{manifest['version']}.zip"
out.parent.mkdir(exist_ok=True)
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as package:
    for name in files:
        if name.endswith(".js"):
            cmd = ["node", str(terser), name, "-c", "passes=3", "-m", "--toplevel"]
            content = subprocess.check_output(cmd, cwd=root).rstrip(b"\r\n")
            package.writestr(name, content)
        else:
            package.write(root / name, name)
print(out)
