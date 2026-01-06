#!/usr/bin/env python3
"""
verify_tar_coverage.py
Vérifie que tous les fichiers sont couverts par au moins un tar.
Usage: python3 verify_tar_coverage.py <files_list.txt> <generate_script.sh> [--excludes node_modules,dist,.git]
"""

import sys
import re
from pathlib import Path

def parse_file_list(filepath):
    """Lit la liste des fichiers et retourne un set de chemins."""
    files = set()
    with open(filepath, 'r') as f:
        for line in f:
            line = line.strip()
            if line and line != '.':
                files.add(line)
    return files

def parse_tar_script(filepath):
    """Extrait les chemins des commandes tar du script."""
    tar_contents = {}

    with open(filepath, 'r') as f:
        content = f.read()

    lines = content.replace('\\\n', ' ').split('\n')

    for line in lines:
        line = line.strip()
        if line.startswith('tar -cf'):
            match = re.search(r'tar -cf\s+(/[^\s]+\.tar)', line)
            if match:
                tar_path = match.group(1)
                tar_name = Path(tar_path).name

                paths_part = re.sub(r'--exclude=\'[^\']+\'', '', line)
                paths_part = re.sub(r'\$EXCLUDES', '', paths_part)
                paths_part = re.sub(r'tar -cf\s+/[^\s]+\.tar', '', paths_part)

                paths = [p.strip() for p in paths_part.split() if p.strip().startswith('./')]

                tar_contents[tar_name] = paths

    return tar_contents

def expand_directories(paths, all_files):
    """Expand les dossiers en liste de fichiers contenus."""
    covered = set()
    for path in paths:
        path = path.rstrip('/')
        if path in all_files:
            covered.add(path)
        for f in all_files:
            if f == path or f.startswith(path + '/'):
                covered.add(f)
    return covered

def should_exclude(filepath, excludes):
    """Vérifie si un fichier doit être exclu."""
    for exc in excludes:
        if exc in filepath:
            return True
    return False

def main():
    if len(sys.argv) < 3:
        print("Usage: python3 verify_tar_coverage.py <files_list.txt> <generate_script.sh> [--excludes node_modules,dist,.git]")
        sys.exit(1)

    files_list = sys.argv[1]
    script_path = sys.argv[2]

    excludes = ['node_modules', '.git', 'dist', 'coverage', '.cache', 'package-lock.json', 'yarn.lock']

    for i, arg in enumerate(sys.argv):
        if arg == '--excludes' and i + 1 < len(sys.argv):
            excludes = sys.argv[i + 1].split(',')

    print(f"=== Vérification de couverture ===")
    print(f"Liste fichiers : {files_list}")
    print(f"Script tar     : {script_path}")
    print(f"Exclusions     : {excludes}")
    print()

    all_files = parse_file_list(files_list)
    print(f"Fichiers totaux dans la liste : {len(all_files)}")

    filtered_files = {f for f in all_files if not should_exclude(f, excludes)}
    print(f"Fichiers après exclusions     : {len(filtered_files)}")

    only_files = {f for f in filtered_files if not any(
        other.startswith(f + '/') for other in filtered_files if other != f
    )}
    print(f"Fichiers (feuilles uniquement): {len(only_files)}")
    print()

    tar_contents = parse_tar_script(script_path)
    print(f"Tars trouvés : {len(tar_contents)}")
    for tar_name, paths in sorted(tar_contents.items()):
        print(f"  - {tar_name}: {len(paths)} chemins")
    print()

    all_covered = set()
    coverage_by_tar = {}

    for tar_name, paths in tar_contents.items():
        covered = expand_directories(paths, only_files)
        coverage_by_tar[tar_name] = covered
        all_covered.update(covered)

    orphans = only_files - all_covered

    print(f"=== RAPPORT DE COUVERTURE ===")
    print(f"Fichiers couverts   : {len(all_covered)} / {len(only_files)}")
    if only_files:
        print(f"Couverture          : {100 * len(all_covered) / len(only_files):.1f}%")
    print(f"Fichiers orphelins  : {len(orphans)}")
    print()

    if orphans:
        print("=== FICHIERS ORPHELINS (non couverts) ===")
        for f in sorted(orphans)[:100]:
            print(f"  {f}")
        if len(orphans) > 100:
            print(f"  ... et {len(orphans) - 100} autres")
        print()

        print("=== SUGGESTION ===")
        orphan_dirs = set()
        for f in orphans:
            parts = f.split('/')
            if len(parts) >= 3:
                orphan_dirs.add('/'.join(parts[:3]))
        print("Dossiers racine des orphelins :")
        for d in sorted(orphan_dirs):
            count = sum(1 for f in orphans if f.startswith(d))
            print(f"  {d} ({count} fichiers)")
    else:
        print("COUVERTURE 100% - Aucun fichier orphelin")

    sys.exit(0 if not orphans else 1)

if __name__ == '__main__':
    main()
