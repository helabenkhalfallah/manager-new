#!/bin/bash
# ============================================================
# Script wrapper pour la régénération de la doc API web-cloud
# Usage: ./doc_regen_web-cloud.sh
# ============================================================

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PYTHON_SCRIPT="$SCRIPT_DIR/doc_regen_web-cloud.py"
DOC_DIR="/var/www/aiapp/doc/data/web-cloud"

# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}============================================================${NC}"
echo -e "${BLUE}  RÉGÉNÉRATION DOCUMENTATION API - WEB-CLOUD${NC}"
echo -e "${BLUE}============================================================${NC}"
echo ""

# Vérifier Python
if ! command -v python3 &> /dev/null; then
    echo -e "${RED}[ERROR]${NC} Python3 non trouvé"
    exit 1
fi

# Vérifier le script Python
if [ ! -f "$PYTHON_SCRIPT" ]; then
    echo -e "${RED}[ERROR]${NC} Script Python non trouvé: $PYTHON_SCRIPT"
    exit 1
fi

# Afficher les stats avant
echo -e "${YELLOW}[AVANT]${NC} Fichiers existants:"
if [ -d "$DOC_DIR" ]; then
    for f in "$DOC_DIR"/*.json; do
        if [ -f "$f" ]; then
            count=$(grep -c '"path"' "$f" || echo "0")
            echo "  $(basename "$f"): $count endpoints"
        fi
    done
else
    echo "  (répertoire non existant)"
fi
echo ""

# Exécuter le script Python
echo -e "${GREEN}[RUN]${NC} Exécution du script Python..."
echo ""
python3 "$PYTHON_SCRIPT"

# Afficher les stats après
echo ""
echo -e "${YELLOW}[APRÈS]${NC} Fichiers générés:"
for f in "$DOC_DIR"/*.json; do
    if [ -f "$f" ]; then
        count=$(grep -c '"path"' "$f" || echo "0")
        echo "  $(basename "$f"): $count endpoints"
    fi
done

echo ""
echo -e "${GREEN}[OK]${NC} Régénération terminée!"
echo ""
echo -e "Fichiers générés dans: ${BLUE}${DOC_DIR}/${NC}"
echo -e "Fichier global: ${BLUE}/var/www/aiapp/doc/data/G-web-cloud.json${NC}"
