#!/usr/bin/env python3
"""
target_generate_manager_svg_tars.py
Génère les tars target_manager_svg dynamiquement depuis mapping_nav.json
"""

import json
import subprocess
import sys
import os
from pathlib import Path

MAPPING_FILE = "/home/ubuntu/mapping_nav.json"
OUTPUT_DIR = "/home/ubuntu"
PREFIX = "target_manager_svg"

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
        # Filtrer les paths qui existent
        existing_paths = []
        for p in paths:
            full_path = os.path.join(base_dir, p.lstrip('./'))
            if os.path.exists(full_path):
                existing_paths.append(p)

        if not existing_paths:
            cmd = ["tar", "-cf", tar_path, "--files-from", "/dev/null"]
        else:
            cmd = ["tar", "-cf", tar_path] + existing_paths

    print(f"Création {tar_name}...")
    try:
        subprocess.run(cmd, cwd=base_dir, check=True, capture_output=True)
        return True
    except subprocess.CalledProcessError as e:
        print(f"  ERREUR: {e}")
        if e.stderr:
            print(f"  {e.stderr.decode()[:200]}")
        return False

def get_svg_paths_for_nav(nav1, nav2=None):
    """
    Génère les chemins SVG pour un NAV1 ou NAV1.NAV2
    Structure: ./bare-metal/dedicated/target_*.svg
    """
    if nav2:
        return [f"./{nav1}/{nav2}"]
    else:
        return [f"./{nav1}"]

def main():
    print(f"=== Génération des tars {PREFIX} (dynamique) ===")
    print(f"Source: {MAPPING_FILE}")

    # Charger le mapping
    mapping = load_mapping()
    base_dir = mapping['paths']['target_svg']

    print(f"Base dir: {base_dir}")

    if not os.path.exists(base_dir):
        print(f"ERREUR: Le répertoire {base_dir} n'existe pas")
        return 1

    os.chdir(base_dir)

    # Supprimer les anciens tars
    for f in Path(OUTPUT_DIR).glob(f"{PREFIX}.*.tar"):
        f.unlink()

    tar_count = 0
    errors = 0

    # === NAV STRUCTURE ===
    for nav1, nav1_data in sorted(mapping['nav_structure'].items()):
        print(f"\n--- {nav1.upper()} ---")

        # Tar global NAV1
        tar_name = f"{PREFIX}.{nav1}.tar"
        paths = get_svg_paths_for_nav(nav1)
        if run_tar(tar_name, paths, base_dir):
            tar_count += 1
        else:
            errors += 1

        # Tars NAV2
        for nav2, nav2_data in sorted(nav1_data.items()):
            if nav2 == 'description':
                continue

            tar_name = f"{PREFIX}.{nav1}.{nav2}.tar"
            paths = get_svg_paths_for_nav(nav1, nav2)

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
