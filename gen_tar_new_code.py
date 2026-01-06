#!/usr/bin/env python3
"""
new_generate_manager_tars.py
Génère les tars new_manager dynamiquement depuis mapping_nav.json
"""

import json
import subprocess
import sys
import os
from pathlib import Path

MAPPING_FILE = "/home/ubuntu/mapping_nav.json"
OUTPUT_DIR = "/home/ubuntu"
PREFIX = "new_manager"

def load_mapping():
    """Charge le fichier mapping_nav.json"""
    with open(MAPPING_FILE, 'r') as f:
        return json.load(f)

def run_tar(tar_name, paths, base_dir):
    """Exécute une commande tar"""
    tar_path = f"{OUTPUT_DIR}/{tar_name}"

    if not paths:
        # Tar vide
        cmd = ["tar", "-cf", tar_path, "--files-from", "/dev/null"]
    else:
        cmd = ["tar", "-cf", tar_path] + paths

    print(f"Création {tar_name}...")
    try:
        subprocess.run(cmd, cwd=base_dir, check=True)
        return True
    except subprocess.CalledProcessError as e:
        print(f"  ERREUR: {e}")
        return False

def main():
    print(f"=== Génération des tars {PREFIX} (dynamique) ===")
    print(f"Source: {MAPPING_FILE}")

    # Charger le mapping
    mapping = load_mapping()
    base_dir = mapping['paths']['new_manager']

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
        paths = tar_data.get('new_manager', [])
        if run_tar(tar_name, paths, base_dir):
            tar_count += 1
        else:
            errors += 1

    # === NAV STRUCTURE ===
    for nav1, nav1_data in sorted(mapping['nav_structure'].items()):
        print(f"\n--- {nav1.upper()} ---")

        # Tar global NAV1 (tout le dossier)
        tar_name = f"{PREFIX}.{nav1}.tar"
        paths = [f"./src/pages/{nav1}"]
        if run_tar(tar_name, paths, base_dir):
            tar_count += 1
        else:
            errors += 1

        # Tars NAV2
        for nav2, nav2_data in sorted(nav1_data.items()):
            if nav2 == 'description':
                continue

            tar_name = f"{PREFIX}.{nav1}.{nav2}.tar"
            paths = nav2_data.get('new_manager', [])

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
    for t in tars:
        size = t.stat().st_size
        if size > 1024*1024:
            size_str = f"{size/1024/1024:.1f}M"
        elif size > 1024:
            size_str = f"{size/1024:.1f}K"
        else:
            size_str = f"{size}B"
        print(f"  {t.name}: {size_str}")

    return 0 if errors == 0 else 1

if __name__ == "__main__":
    sys.exit(main())
