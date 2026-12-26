#!/bin/bash
# Cały rysunek salonu od modelu do dist/ (ok. 1 min). Wymaga: pip install opencv-python-headless embreex pillow
set -e
unset FLOORPLAN_PICTURES FLOORPLAN_NAMES FLOORPLAN_ORIENTATION FLOORPLAN_PREVIEW      # wynik trafia do publicznego dist/
cd "$(dirname "$0")/../.."; R=$PWD
# kopia modelu bez prywatnych obrazów; szczeliny w szafce 1,5 cm
rm -rf pub/model; mkdir -p pub/model/dist pub/model/pub pub/pokoj; cp -r src build.mjs package.json pub/model/; ln -s "$R/node_modules" pub/model/node_modules
(cd pub/model && FLOORPLAN_PREVIEW=pub/index.html node build.mjs)
jeden() { node tools/rysunek/przebiegi.cjs salon 45 3000 2562 s$1 $1 >/dev/null && python3 tools/rysunek/swiatla.py s$1 && python3 tools/rysunek/rysunek.py s$1
  cp pub/pokoj/s$1.webp dist/pokoj-salon-$2.webp; cp pub/pokoj/s$1-swiatla.webp dist/pokoj-salon-$2-swiatla.webp; cp pub/pokoj/s$1-dane.json dist/pokoj-salon-$2.json; }
jeden 1 swieta & a=$!; jeden 0 zwykly & b=$!; wait $a; wait $b
node build.mjs
