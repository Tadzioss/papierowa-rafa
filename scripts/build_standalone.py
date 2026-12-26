#!/usr/bin/env python3
"""Bundles Papierowa Rafa PWA into a single self-contained HTML file using relative repo paths."""
import base64
import json
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_PATH = Path(sys.argv[1]) if len(sys.argv) > 1 else (ROOT / "dist" / "papierowa-rafa-poziom-1.html")

css = (ROOT / "styles.css").read_text(encoding="utf-8")
idx_html = (ROOT / "index.html").read_text(encoding="utf-8")

body_match = re.search(r"<body>([\s\S]*?)<script type=\"module\"", idx_html)
assert body_match, "Could not extract <body> from index.html"
body_inner = body_match.group(1).strip()

modules_order = [
    "src/i18n.js",
    "src/levels/world1.js",
    "src/levels/world2.js",
    "src/levels/world3.js",
    "src/levels/world4.js",
    "src/meta.js",
    "src/storage.js",
    "src/pwa-update.js",
    "src/audio.js",
    "src/input.js",
    "src/animator.js",
    "src/entities.js",
    "src/renderer.js",
    "src/main.js",
]

js_chunks = []
for rel in modules_order:
    code = (ROOT / rel).read_text(encoding="utf-8")
    code = re.sub(r"^\s*import\s+[\s\S]*?from\s+['\"][^'\"]+['\"];?\s*$", "", code, flags=re.MULTILINE)
    code = re.sub(r"^\s*export\s+(?=(const|let|var|function|class)\b)", "", code, flags=re.MULTILINE)
    js_chunks.append(f"// ===== {rel} =====\n{code.strip()}\n")

bundle_js = "\n".join(js_chunks)

assets_uri_map = {}
for webp_path in sorted((ROOT / "assets").glob("paper_*.webp")):
    key = webp_path.stem
    b64 = base64.b64encode(webp_path.read_bytes()).decode("ascii")
    assets_uri_map[key] = f"data:image/webp;base64,{b64}"

tpl = """<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
  <title>Paper Reef / Papierowa Rafa (v2.2.0 • PL/EN)</title>
  <style>
__INLINE_CSS__
  </style>
</head>
<body>
__INLINE_BODY__
  <script>
    window.__SKIP_AUTO_BOOT__ = true;
    window.__EMBEDDED_ASSETS__ = __INLINE_ASSETS__;
__INLINE_JS__
    bootGame(window.__EMBEDDED_ASSETS__);
  </script>
</body>
</html>
"""

out = (
    tpl.replace("__INLINE_CSS__", css)
    .replace("__INLINE_BODY__", body_inner)
    .replace("__INLINE_ASSETS__", json.dumps(assets_uri_map))
    .replace("__INLINE_JS__", bundle_js)
)

OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
OUT_PATH.write_text(out, encoding="utf-8")
print(f"Built standalone Papierowa Rafa HTML -> {len(out)/1024:.1f} KB at {OUT_PATH}")
