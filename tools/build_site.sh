#!/usr/bin/env bash
# Assemble the public site into _site/: LP + legal at root, menus under /menus/<slug>/
set -euo pipefail
BASE_URL="${1:-https://akira99-ops.github.io/inbound-menu}"
cd "$(dirname "$0")/.."
rm -rf _site dist && mkdir -p _site/menus
for f in samples/*.json; do node tools/build_menu.js "$f" --base-url "$BASE_URL/menus"; done
cp -r site/. _site/
cp -r dist/. _site/menus/
touch _site/.nojekyll
echo "Built _site for $BASE_URL"
