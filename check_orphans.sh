#!/bin/bash
# Find SVG files without corresponding TXT files
cd /home/ubuntu
grep "\.svg$" old_manager_svg_files.txt | while read svg; do
    txt="${svg%.svg}.txt"
    if ! grep -qF "$txt" old_manager_svg_files.txt; then
        echo "$svg"
    fi
done
