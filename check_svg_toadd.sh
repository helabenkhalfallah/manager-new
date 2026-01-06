#!/bin/bash
# check_svg_toadd.sh - Trouve les TXT sans SVG et genere les fichiers toadd/

TOADD_DIR="/home/ubuntu/action-svg2txt/toadd"
SVG_DIR="/home/ubuntu/old_manager_svg"

# 1. Efface le contenu de toadd/
rm -f "$TOADD_DIR"/*.txt 2>/dev/null
mkdir -p "$TOADD_DIR"

# 2. Trouve tous les TXT sans SVG
cd "$SVG_DIR"
find . -name "*.txt" ! -name "*.~*~" | while read txt; do
  svg="${txt%.txt}.svg"
  if [ ! -f "$svg" ]; then
    # Extraire NAV1.NAV2 du chemin
    dir=$(dirname "$txt" | sed 's|^\./||')
    nav=$(echo "$dir" | tr '/' '.')
    svgname=$(basename "${txt%.txt}.svg")

    # Ajouter au fichier correspondant
    echo "$svgname" >> "$TOADD_DIR/$nav.txt"
  fi
done

# 3. Afficher le résumé
echo "=== SVG manquants par domaine ==="
for f in "$TOADD_DIR"/*.txt; do
  if [ -f "$f" ]; then
    count=$(wc -l < "$f")
    name=$(basename "$f")
    printf "%-35s -> %d SVG\n" "$name" "$count"
  fi
done

total=$(cat "$TOADD_DIR"/*.txt 2>/dev/null | wc -l)
echo "---"
echo "Total: $total SVG manquants"
