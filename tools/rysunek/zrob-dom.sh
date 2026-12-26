#!/bin/bash
# Rysunek całego domu od modelu do dist/ (ok. 1,5 min). Najpierw raz zrob.sh (robi kopię modelu bez prywatnych obrazów).
cd "$(dirname "$0")/../.."; mkdir -p pub/dom; set -eo pipefail
unset FLOORPLAN_PICTURES FLOORPLAN_NAMES FLOORPLAN_ORIENTATION FLOORPLAN_PREVIEW
jeden() { node tools/rysunek/dom-przebiegi.cjs s$1 $1 | tail -1; python3 tools/rysunek/dom-swiatla.py s$1 a & p=$!; python3 tools/rysunek/dom-swiatla.py s$1 b; wait $p; python3 tools/rysunek/dom-rysunek.py s$1
  cp pub/dom/s$1.webp dist/pokoj-dom-$2.webp; cp pub/dom/s$1-swiatla.webp dist/pokoj-dom-$2-swiatla.webp; cp pub/dom/s$1.dane.json dist/pokoj-dom-$2.json; }
jeden 1 swieta & a=$!; jeden 0 zwykly & b=$!; wait $a; wait $b
