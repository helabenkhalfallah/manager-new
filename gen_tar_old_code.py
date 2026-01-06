#!/usr/bin/env python3
"""
old_generate_manager_tars.py
Génère les tars old_manager dynamiquement depuis mapping_nav.json
"""

import json
import subprocess
import sys
import os
from pathlib import Path

MAPPING_FILE = "/home/ubuntu/mapping_nav.json"
OUTPUT_DIR = "/home/ubuntu"
PREFIX = "old_manager"

# Exclusions pour old_manager (node_modules, .git, etc.)
EXCLUDES = [
    "--exclude=node_modules",
    "--exclude=.git",
    "--exclude=dist",
    "--exclude=coverage",
    "--exclude=*.lock",
    "--exclude=yarn.lock",
    "--exclude=package-lock.json",
    "--exclude=*.map",
    "--exclude=.cache"
]

def load_mapping():
    """Charge le fichier mapping_nav.json"""
    with open(MAPPING_FILE, 'r') as f:
        return json.load(f)

def run_tar(tar_name, paths, base_dir):
    """Exécute une commande tar avec exclusions"""
    tar_path = f"{OUTPUT_DIR}/{tar_name}"

    if not paths:
        # Tar vide
        cmd = ["tar", "-cf", tar_path, "--files-from", "/dev/null"]
    else:
        cmd = ["tar", "-cf", tar_path] + EXCLUDES + paths

    print(f"Création {tar_name}...")
    try:
        subprocess.run(cmd, cwd=base_dir, check=True, capture_output=True)
        return True
    except subprocess.CalledProcessError as e:
        print(f"  ERREUR: {e}")
        if e.stderr:
            print(f"  {e.stderr.decode()[:200]}")
        return False

def main():
    print(f"=== Génération des tars {PREFIX} (dynamique) ===")
    print(f"Source: {MAPPING_FILE}")

    # Charger le mapping
    mapping = load_mapping()
    base_dir = mapping['paths']['old_manager']

    # old_manager base is /home/ubuntu/manager/packages/manager
    # but paths in JSON are relative to /home/ubuntu/manager
    base_dir = "/home/ubuntu/manager"

    print(f"Base dir: {base_dir}")
    os.chdir(base_dir)

    # Supprimer les anciens tars
    for f in Path(OUTPUT_DIR).glob(f"{PREFIX}.*.tar"):
        f.unlink()

    tar_count = 0
    errors = 0

    # === SPECIAL TARS ===
    print("\n--- Special tars ---")
    for tar_key, tar_data in mapping['special_tars'].items():
        tar_name = f"{PREFIX}.{tar_key}.tar"
        paths = tar_data.get('old_manager', [])
        if run_tar(tar_name, paths, base_dir):
            tar_count += 1
        else:
            errors += 1

    # === NAV STRUCTURE ===
    for nav1, nav1_data in sorted(mapping['nav_structure'].items()):
        print(f"\n--- {nav1.upper()} ---")

        # Collecter tous les paths old_manager pour ce NAV1
        all_nav1_paths = []
        for nav2, nav2_data in nav1_data.items():
            if nav2 == 'description':
                continue
            all_nav1_paths.extend(nav2_data.get('old_manager', []))

        # Tar global NAV1 (tous les paths combinés)
        tar_name = f"{PREFIX}.{nav1}.tar"
        # Dédupliquer
        unique_paths = list(dict.fromkeys(all_nav1_paths))
        if run_tar(tar_name, unique_paths, base_dir):
            tar_count += 1
        else:
            errors += 1

        # Tars NAV2
        for nav2, nav2_data in sorted(nav1_data.items()):
            if nav2 == 'description':
                continue

            tar_name = f"{PREFIX}.{nav1}.{nav2}.tar"
            paths = nav2_data.get('old_manager', [])

            if run_tar(tar_name, paths, base_dir):
                tar_count += 1
            else:
                errors += 1

    # === RÉSUMÉ ===
    print(f"\n=== Résumé ===")
    print(f"Tars créés: {tar_count}")
    print(f"Erreurs: {errors}")

    # Liste des tars
    tars = sorted(Path(OUTPUT_DIR).glob(f"{PREFIX}.*.tar"))
    print(f"\nFichiers générés: {len(tars)}")

    total_size = 0
    for t in tars:
        size = t.stat().st_size
        total_size += size
        if size > 1024*1024:
            size_str = f"{size/1024/1024:.1f}M"
        elif size > 1024:
            size_str = f"{size/1024:.1f}K"
        else:
            size_str = f"{size}B"
        print(f"  {t.name}: {size_str}")

    print(f"\nTaille totale: {total_size/1024/1024:.1f}M")

    return 0 if errors == 0 else 1

if __name__ == "__main__":
    sys.exit(main())
