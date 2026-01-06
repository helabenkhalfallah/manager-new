#!/bin/bash
# check_svg.sh - Trouve les TXT sans SVG correspondant
# Usage: bash check_svg.sh

cd /home/ubuntu/old_manager_svg
for txt in $(find . -name "*.txt" ! -name "*.~*~"); do
  svg="${txt%.txt}.svg"
  [ ! -f "$svg" ] && echo "$txt"
done
