#!/bin/sh
# Copy the current CVs from the project files (carreira/) into cv/ under the same fixed names, so the site
# serves exactly the files the career hub uses. Run it whenever a CV changes, then commit, push and check live.
# Usage: sh tools/sync-cv.sh [source folder]   (default /mnt/project-files/carreira)
set -e
SRC="${1:-/mnt/project-files/carreira}"
cd "$(dirname "$0")/.."
for f in Felipe_Bellintani_Resume_EN.pdf Felipe_Bellintani_Curriculo_PT.pdf Felipe_Bellintani_Selected_Work.pdf; do
  [ -f "$SRC/$f" ] || { echo "missing: $SRC/$f"; exit 1; }
  head -c 5 "$SRC/$f" | grep -q '%PDF-' || { echo "not a PDF: $f"; exit 1; }
  if cmp -s "$SRC/$f" "cv/$f"; then echo "same     cv/$f"; continue; fi
  # Never overwrite a newer site copy with an older carreira/ file (Dec 21 2026: a CV fix landed in cv/ first)
  committed=$(git log -1 --format=%ct -- "cv/$f" 2>/dev/null || echo 0)
  src=$(stat -c %Y "$SRC/$f")
  if [ "${committed:-0}" -gt "$src" ] && [ "$FORCE" != 1 ]; then
    echo "NEWER ON SITE  cv/$f  (copy it to $SRC first, or FORCE=1 to overwrite)"; continue
  fi
  cp "$SRC/$f" "cv/$f"; echo "UPDATED  cv/$f"
done
