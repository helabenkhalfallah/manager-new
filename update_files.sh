#!/bin/bash
# update_files.sh - Génère les listes de fichiers pour new/old manager
# Usage: ./update_files.sh

set -e

# Couleurs
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

BASE_DIR="/home/ubuntu"
EXCLUDES="node_modules|\.git|dist|coverage|\.cache|package-lock\.json|yarn\.lock|\.map$"

echo -e "${BLUE}=== Génération des listes de fichiers ===${NC}"
echo "Date: $(date '+%Y-%m-%d %H:%M:%S')"

# Fonction pour générer une liste
generate_list() {
    local name="$1"
    local src_dir="$2"
    local output_file="$3"
    local pattern="${4:-}"  # Pattern optionnel (ex: "*.svg" ou "svg+txt")
    
    echo ""
    echo -e "${YELLOW}--- $name ---${NC}"
    
    if [[ ! -d "$src_dir" ]]; then
        echo -e "  ⚠️  Dossier non trouvé: $src_dir"
        > "$output_file"  # Fichier vide pour éviter erreurs
        return 1
    fi
    
    cd "$src_dir"
    
    if [[ "$pattern" == "svg+txt" ]]; then
        find . -type f \( -name "*.svg" -o -name "*.txt" \) | sort > "$output_file"
    elif [[ -n "$pattern" ]]; then
        find . -type f -name "$pattern" | sort > "$output_file"
    else
        find . -type f | grep -vE "($EXCLUDES)" | sort > "$output_file"
    fi
    
    local count=$(wc -l < "$output_file")
    echo -e "  ${GREEN}✅${NC} $count fichiers → $(basename $output_file)"
}

# === CODE SOURCE ===
echo -e "\n${CYAN}▶ CODE SOURCE${NC}"

generate_list "new_manager (React/Vite)" \
    "$BASE_DIR/aiapp/frontend" \
    "$BASE_DIR/new_manager_files.txt"

generate_list "old_manager (Angular monorepo + API libs)" \
    "$BASE_DIR/manager" \
    "$BASE_DIR/old_manager_files.txt"

generate_list "static_siteweb (HTML templates statiques)" \
    "$BASE_DIR/aiapp/static" \
    "$BASE_DIR/static_siteweb_files.txt"

# === CAPTURES SVG ===
echo -e "\n${CYAN}▶ CAPTURES SVG + DESCRIPTIONS${NC}"

generate_list "old_manager_svg (captures écrans Angular)" \
    "$BASE_DIR/old_manager_svg" \
    "$BASE_DIR/old_manager_svg_files.txt" \
    "svg+txt"

generate_list "new_manager_svg (captures écrans React)" \
    "$BASE_DIR/new_manager_svg" \
    "$BASE_DIR/new_manager_svg_files.txt" \
    "svg+txt"

generate_list "old2new_manager_svg (comparaisons old→new)" \
    "$BASE_DIR/old2new_manager_svg" \
    "$BASE_DIR/old2new_manager_svg_files.txt" \
    "svg+txt"

generate_list "target_manager_svg (objectifs visuels cibles)" \
    "$BASE_DIR/target_manager_svg" \
    "$BASE_DIR/target_manager_files.txt" \
    "svg+txt"

cd "$BASE_DIR"

echo ""
echo -e "${BLUE}=== Fichiers générés ===${NC}"
ls -lh "$BASE_DIR"/*_files.txt 2>/dev/null | awk '{printf "  %-40s %s\n", $9, $5}'

echo ""
echo -e "${BLUE}=== Détail old_manager ===${NC}"
for subdir in "ovh-api-services" "ng-ovh-api-wrappers" "packages"; do
    count=$(grep -c "$subdir/" "$BASE_DIR/old_manager_files.txt" 2>/dev/null || echo 0)
    printf "  %-25s %5d fichiers\n" "$subdir/:" "$count"
done

echo ""
echo -e "${BLUE}=== Détail static_siteweb ===${NC}"
for subdir in "web-cloud/voip" "web-cloud/hosting" "web-cloud/emails" "web-cloud/access"; do
    count=$(grep -c "$subdir/" "$BASE_DIR/static_siteweb_files.txt" 2>/dev/null || echo 0)
    printf "  %-25s %5d fichiers\n" "$subdir/:" "$count"
done

echo ""
echo -e "${BLUE}=== Couverture SVG ===${NC}"
count_pattern() { grep "$1" "$2" 2>/dev/null | wc -l; }
OLD_SVG=$(count_pattern '\.svg$' "$BASE_DIR/old_manager_svg_files.txt")
OLD_TXT=$(count_pattern '\.txt$' "$BASE_DIR/old_manager_svg_files.txt")
NEW_SVG=$(count_pattern '\.svg$' "$BASE_DIR/new_manager_svg_files.txt")
NEW_TXT=$(count_pattern '\.txt$' "$BASE_DIR/new_manager_svg_files.txt")
OLD2NEW_SVG=$(count_pattern '\.svg$' "$BASE_DIR/old2new_manager_svg_files.txt")
OLD2NEW_TXT=$(count_pattern '\.txt$' "$BASE_DIR/old2new_manager_svg_files.txt")
TARGET_SVG=$(count_pattern '\.svg$' "$BASE_DIR/target_manager_files.txt")
TARGET_TXT=$(count_pattern '\.txt$' "$BASE_DIR/target_manager_files.txt")

printf "  %-25s %4d svg, %4d txt\n" "old_manager_svg:" "$OLD_SVG" "$OLD_TXT"
printf "  %-25s %4d svg, %4d txt\n" "new_manager_svg:" "$NEW_SVG" "$NEW_TXT"
printf "  %-25s %4d svg, %4d txt\n" "old2new_manager_svg:" "$OLD2NEW_SVG" "$OLD2NEW_TXT"
printf "  %-25s %4d svg, %4d txt\n" "target_manager_svg:" "$TARGET_SVG" "$TARGET_TXT"

echo ""
echo -e "${BLUE}=== Progression migration ===${NC}"
if [[ $OLD_SVG -gt 0 ]]; then
    RATIO_NEW=$((NEW_SVG * 100 / OLD_SVG))
    RATIO_COMPARE=$((OLD2NEW_SVG * 100 / OLD_SVG))
    RATIO_TARGET=$((TARGET_SVG * 100 / OLD_SVG))
    echo -e "  Écrans React implémentés:  ${GREEN}${RATIO_NEW}%${NC} ($NEW_SVG/$OLD_SVG)"
    echo -e "  Comparaisons documentées:  ${GREEN}${RATIO_COMPARE}%${NC} ($OLD2NEW_SVG/$OLD_SVG)"
    echo -e "  Objectifs visuels définis: ${GREEN}${RATIO_TARGET}%${NC} ($TARGET_SVG/$OLD_SVG)"
else
    echo "  ⚠️  Pas de référence old_manager_svg"
fi

echo ""
echo -e "${GREEN}✅ Terminé${NC}"
