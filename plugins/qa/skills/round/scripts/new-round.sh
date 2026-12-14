#!/bin/sh
# Make a test round folder: REPORT.md from the template, plus screenshots/ and videos/.
# Usage: sh new-round.sh <folder> "<feature>"
# Refuses to overwrite an existing REPORT.md.
set -eu
[ $# -eq 2 ] || { echo "usage: new-round.sh <folder> \"<feature>\"" >&2; exit 2; }
folder=$1
feature=$2
here=$(cd "$(dirname "$0")/.." && pwd)
report="$folder/REPORT.md"
[ -e "$report" ] && { echo "$report exists, not overwriting" >&2; exit 1; }
mkdir -p "$folder/screenshots" "$folder/videos"
today=$(date +%Y-%m-%d)
commit=$(git -C "$folder" rev-parse --short HEAD 2>/dev/null || echo "{commit}")
branch=$(git -C "$folder" branch --show-current 2>/dev/null || echo "{branch}")
# Fill only the values known for sure; the rest stay as {placeholders} to be written by hand.
awk -v f="$feature" -v d="$today" -v c="$commit" -v b="$branch" '{
  gsub(/\{feature\}/, f); gsub(/\{date\}/, d); gsub(/\{commit\}/, c); gsub(/\{branch\}/, b); print
}' "$here/references/report.md" > "$report"
echo "$report"
