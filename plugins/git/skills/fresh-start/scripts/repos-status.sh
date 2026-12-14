#!/bin/sh
# Read-only status of every git repo directly under a folder (and the folder itself if it is one):
# branch, uncommitted files, commits not pushed, and whether it sits on its default branch.
# Usage: sh repos-status.sh <folder>
set -eu
[ $# -eq 1 ] || { echo "usage: repos-status.sh <folder>" >&2; exit 2; }
root=$1
tab=$(printf '\t')
{
  printf 'REPO\tBRANCH\tDIRTY\tAHEAD\tON DEFAULT\n'
  for dir in "$root" "$root"/*/; do
    dir=${dir%/}
    [ -d "$dir/.git" ] || [ -f "$dir/.git" ] || continue
    g() { git -C "$dir" --no-optional-locks "$@" 2>/dev/null; }
    branch=$(g branch --show-current || true)
    [ -n "$branch" ] || branch="(detached)"
    dirty=$(g status --porcelain | wc -l | tr -d ' ')
    ahead=$(g rev-list --count '@{upstream}..HEAD' || echo "no upstream")
    default=$(g symbolic-ref --short refs/remotes/origin/HEAD | sed 's#^origin/##' || true)
    if [ -z "$default" ]; then on="unknown"; elif [ "$branch" = "$default" ]; then on="yes"; else on="no, default is $default"; fi
    printf '%s\t%s\t%s\t%s\t%s\n' "$(basename "$dir")" "$branch" "$dirty" "$ahead" "$on"
  done
} | column -t -s "$tab"
