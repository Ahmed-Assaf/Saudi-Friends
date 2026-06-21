#!/bin/bash
echo "=== Checking RTL Violations ==="
grep -rnE "(ml-|mr-|pl-|pr-|text-left|text-right|border-l|border-r)" --include="*.html" . | wc -l

echo "=== Checking Fixed Widths > 200px ==="
grep -rnE "w-\[[2-9][0-9]{2}px\]" --include="*.html" . | wc -l

echo "=== Checking Unresponsive Grids (grid-cols-3 without sm/md/lg) ==="
grep -rnE "class=\"[^\"]*grid-cols-[2-9]" --include="*.html" . | grep -v "md:" | grep -v "lg:" | grep -v "sm:"

echo "=== Checking Tables without overflow-x-auto wrapper ==="
grep -rn "table" --include="*.html" . | grep -v "overflow" | head -n 10
