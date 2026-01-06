#!/bin/bash
set -e

echo "=== Generation des tars target_manager_svg (statique depuis prompt_target) ==="
cd /home/ubuntu/target_manager_svg

# Suppression des anciens tars (UNIQUEMENT target_manager_svg)
rm -f /home/ubuntu/target_manager_svg.*.tar

# ============================================================
# LISTE DES TARS CONNUS (extraite de prompt_target.*.txt)
# ============================================================

KNOWN_TARS=(
  # bare-metal (4)
  "bare-metal.dedicated"
  "bare-metal.general"
  "bare-metal.storage"
  "bare-metal.vps"
  # general (7)
  "general.account"
  "general.api"
  "general.billing"
  "general.billing-addons"
  "general.carbon"
  "general.general"
  "general.support"
  # iam (7)
  "iam.general"
  "iam.identities"
  "iam.keys"
  "iam.observability"
  "iam.policies"
  "iam.secrets"
  "iam.settings"
  # license (9)
  "license.cloudlinux"
  "license.cpanel"
  "license.directadmin"
  "license.general"
  "license.office"
  "license.plesk"
  "license.sqlserver"
  "license.virtuozzo"
  "license.windows"
  # network (9)
  "network.anti-ddos-game"
  "network.anti-ddos-vac"
  "network.cdn"
  "network.general"
  "network.load-balancer"
  "network.ovhcloud-connect"
  "network.subnet"
  "network.vpn"
  "network.vrack"
  # private-cloud (7)
  "private-cloud.general"
  "private-cloud.managed-baremetal"
  "private-cloud.nutanix"
  "private-cloud.sap"
  "private-cloud.storage"
  "private-cloud.veeam"
  "private-cloud.vmware"
  # public-cloud (9)
  "public-cloud.ai-ml"
  "public-cloud.compute"
  "public-cloud.containers"
  "public-cloud.databases"
  "public-cloud.general"
  "public-cloud.network"
  "public-cloud.project"
  "public-cloud.quantum"
  "public-cloud.storage"
  # web-cloud (7)
  "web-cloud.access"
  "web-cloud.domains"
  "web-cloud.emails"
  "web-cloud.general"
  "web-cloud.hosting"
  "web-cloud.voip"
  "web-cloud.wordpress"
)

# Liste des NAV1 connus
KNOWN_NAV1=("bare-metal" "general" "iam" "license" "network" "private-cloud" "public-cloud" "web-cloud")

# Compteurs
count=0
empty_count=0

# ============================================================
# 1. CREATION DES REPERTOIRES MANQUANTS
# ============================================================

echo ""
echo "=== Creation des repertoires manquants ==="

for entry in "${KNOWN_TARS[@]}"; do
  nav1="${entry%%.*}"
  nav2="${entry#*.}"
  dir_path="./${nav1}/${nav2}"

  if [ ! -d "$dir_path" ]; then
    mkdir -p "$dir_path"
    echo "  + mkdir ${nav1}/${nav2}"
  fi
done

# ============================================================
# 2. GENERATION DES TARS CONNUS (57 tars)
# ============================================================

echo ""
echo "=== Generation des tars connus ==="

for entry in "${KNOWN_TARS[@]}"; do
  nav1="${entry%%.*}"
  nav2="${entry#*.}"
  dir_path="./${nav1}/${nav2}"
  tar_name="target_manager_svg.${entry}.tar"

  svg_count=$(find "$dir_path" -name "*.svg" -type f 2>/dev/null | wc -l)

  if [ "$svg_count" -gt 0 ]; then
    echo "  [${svg_count} SVG] ${tar_name}"
  else
    echo "  [vide]    ${tar_name}"
    empty_count=$((empty_count + 1))
  fi

  tar -cf "/home/ubuntu/${tar_name}" "$dir_path"
  count=$((count + 1))
done

# ============================================================
# 3. GENERATION DES TARS OTHER PAR NAV1
# ============================================================

echo ""
echo "=== Generation des tars other par NAV1 ==="

for nav1 in "${KNOWN_NAV1[@]}"; do
  # Construire la liste des NAV2 connus pour ce NAV1
  known_nav2=()
  for entry in "${KNOWN_TARS[@]}"; do
    entry_nav1="${entry%%.*}"
    entry_nav2="${entry#*.}"
    if [ "$entry_nav1" = "$nav1" ]; then
      known_nav2+=("$entry_nav2")
    fi
  done

  # Construire les excludes pour tar
  excludes=""
  for nav2 in "${known_nav2[@]}"; do
    excludes="$excludes --exclude=./${nav1}/${nav2}"
  done

  # Compter les SVG dans tout le NAV1
  total_nav1=$(find "./${nav1}" -name "*.svg" -type f 2>/dev/null | wc -l)

  # Compter les SVG dans les NAV2 connus
  known_count=0
  for nav2 in "${known_nav2[@]}"; do
    if [ -d "./${nav1}/${nav2}" ]; then
      nav2_count=$(find "./${nav1}/${nav2}" -name "*.svg" -type f 2>/dev/null | wc -l)
      known_count=$((known_count + nav2_count))
    fi
  done

  # SVG restants = total - connus
  other_count=$((total_nav1 - known_count))
  tar_name="target_manager_svg.${nav1}.other.tar"

  if [ -d "./${nav1}" ]; then
    if [ "$other_count" -gt 0 ]; then
      echo "  [${other_count} SVG] ${tar_name}"
    else
      echo "  [vide]    ${tar_name}"
      empty_count=$((empty_count + 1))
    fi

    tar -cf "/home/ubuntu/${tar_name}" $excludes "./${nav1}" 2>/dev/null || tar -cf "/home/ubuntu/${tar_name}" --files-from /dev/null
    count=$((count + 1))
  fi
done

# ============================================================
# 4. GENERATION DU TAR OTHER GLOBAL (racine)
# ============================================================

echo ""
echo "=== Generation du tar other global ==="

# Excludes pour tous les NAV1 connus (pour tar)
root_excludes=""
for nav1 in "${KNOWN_NAV1[@]}"; do
  root_excludes="$root_excludes --exclude=./${nav1}"
done

# Compter total SVG
total_all=$(find . -name "*.svg" -type f 2>/dev/null | wc -l)

# Compter SVG dans les NAV1 connus
known_all=0
for nav1 in "${KNOWN_NAV1[@]}"; do
  if [ -d "./${nav1}" ]; then
    nav1_count=$(find "./${nav1}" -name "*.svg" -type f 2>/dev/null | wc -l)
    known_all=$((known_all + nav1_count))
  fi
done

# SVG restants = total - connus
other_global_count=$((total_all - known_all))
tar_name="target_manager_svg.other.tar"

if [ "$other_global_count" -gt 0 ]; then
  echo "  [${other_global_count} SVG] ${tar_name}"
else
  echo "  [vide]    ${tar_name}"
  empty_count=$((empty_count + 1))
fi

tar -cf "/home/ubuntu/${tar_name}" $root_excludes . 2>/dev/null || tar -cf "/home/ubuntu/${tar_name}" --files-from /dev/null
count=$((count + 1))

# ============================================================
# RAPPORT FINAL
# ============================================================

echo ""
echo "============================================================"
echo "=== RAPPORT FINAL ==="
echo "============================================================"
echo "Tars crees        : $count"
echo "Tars vides        : $empty_count"
echo "Tars avec contenu : $((count - empty_count))"
echo ""
echo "=== Repartition par NAV1 ==="
ls -1 /home/ubuntu/target_manager_svg.*.tar 2>/dev/null | \
  sed 's|.*/target_manager_svg\.||; s|\.tar$||' | \
  cut -d'.' -f1 | sort | uniq -c | sort -rn
echo ""
echo "=== Liste des tars ==="
ls -lh /home/ubuntu/target_manager_svg.*.tar 2>/dev/null | awk '{print $5, $9}' | sort -k2
