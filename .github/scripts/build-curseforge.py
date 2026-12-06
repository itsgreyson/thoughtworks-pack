#!/usr/bin/env python3
"""Turn a copy of the packwiz pack into a CurseForge-importable zip.

Run from inside a *copy* of the pack (it rewrites mods/). Steps:
  1. Every mod that only has Modrinth (or direct-URL) metadata is downloaded
     into mods/ as a plain jar, and its .pw.toml is deleted.
  2. `packwiz curseforge detect` fingerprints those jars against CurseForge.
     Byte-identical files on CurseForge become normal CurseForge references
     (the CurseForge app downloads them itself); the rest stay as jars.
  3. `packwiz curseforge export` writes the zip. Jars that are still loose
     (greymatter core, Modrinth-only mods) go into overrides/mods/.
"""
import hashlib, os, subprocess, sys, tomllib, urllib.request

PACKWIZ = os.environ.get("PACKWIZ", "packwiz")
OUT = sys.argv[1] if len(sys.argv) > 1 else "Thoughtworks-CurseForge.zip"
# Files that must never ship in a public release.
STRIP = ["kubejs/server_scripts/zz_dev_export.js", "README.md"]

def run(*args):
    print("+", " ".join(args), flush=True)
    subprocess.run(args, check=True)

for path in STRIP:
    if os.path.exists(path):
        os.remove(path)
        print("stripped", path)

converted = 0
for name in sorted(os.listdir("mods")):
    if not name.endswith(".pw.toml"):
        continue
    meta_path = os.path.join("mods", name)
    with open(meta_path, "rb") as f:
        meta = tomllib.load(f)
    if "curseforge" in meta.get("update", {}):
        continue  # already a CurseForge mod, export handles it
    if meta.get("side") == "server":
        os.remove(meta_path)  # server-only mods don't belong in a client pack
        continue
    dl = meta["download"]
    req = urllib.request.Request(dl["url"], headers={"User-Agent": "thoughtworks-pack-ci"})
    data = urllib.request.urlopen(req, timeout=120).read()
    algo = dl.get("hash-format", "sha256")
    if hashlib.new(algo, data).hexdigest() != dl["hash"]:
        sys.exit(f"hash mismatch for {meta['filename']}")
    with open(os.path.join("mods", meta["filename"]), "wb") as f:
        f.write(data)
    os.remove(meta_path)
    converted += 1
print(f"downloaded {converted} non-CurseForge mods as jars")

run(PACKWIZ, "refresh")
run(PACKWIZ, "curseforge", "detect")
run(PACKWIZ, "refresh")
loose = sorted(n for n in os.listdir("mods") if n.endswith(".jar"))
print(f"{len(loose)} jars will ship inside the zip (not on CurseForge):")
for n in loose:
    print("  ", n)
run(PACKWIZ, "curseforge", "export", "-s", "client", "-o", OUT)
