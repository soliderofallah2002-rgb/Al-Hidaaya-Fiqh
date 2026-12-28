#!/usr/bin/env python3
"""Run after any change: python3 build.py
Refreshes the version in index.html and the list of files saved for offline use (files.json)."""
import hashlib, json, re
from pathlib import Path

root = Path(__file__).resolve().parent
SKIP = {'README.md', '.nojekyll', 'files.json', 'sw.js', 'build.py'}
sha = lambda b: hashlib.sha256(b).hexdigest()

paths = sorted(p for p in root.rglob('*') if p.is_file()
               and p.relative_to(root).as_posix() not in SKIP
               and not any(x.startswith('.') for x in p.relative_to(root).parts))
index = root / 'index.html'
plain = re.sub(r'\?v=\w+', '?v=', index.read_text(encoding='utf-8'))
h = hashlib.sha256(plain.encode())
for p in paths:
    if p != index:
        h.update(p.relative_to(root).as_posix().encode() + p.read_bytes())
ver = h.hexdigest()[:8]
index.write_text(plain.replace('?v=', '?v=' + ver), encoding='utf-8')
files = {p.relative_to(root).as_posix(): [sha(p.read_bytes())[:16], p.stat().st_size] for p in paths}
out = {'ver': ver, 'id': sha(json.dumps(files).encode())[:12], 'files': files}
(root / 'files.json').write_text(json.dumps(out, separators=(',', ':')), encoding='utf-8')
print('version', ver, '-', len(files), 'files')
