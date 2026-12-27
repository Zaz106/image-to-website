#!/bin/sh
# Builds index.html and page.css from sections/NN-*.html|css (in name order).
cd "$(dirname "$0")/.."
{ sed -n '1,/<!-- SECTIONS -->/p' .page-build/shell.html | sed '$d'
  for f in sections/*.html; do cat "$f"; echo; done
  sed -n '/<!-- SECTIONS -->/,$p' .page-build/shell.html | sed '1d'; } > index.html
{ echo "/* Structura page styles: built from sections/*.css by .page-build/assemble.sh */"
  for f in sections/*.css; do echo "/* ---- $f ---- */"; cat "$f"; echo; done; } > page.css
