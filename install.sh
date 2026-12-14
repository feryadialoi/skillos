#!/bin/sh
# Install SkillOS skills as flat folders for agents without plugin namespaces.
# Claude Code users install the marketplace instead (see README.md).
# Usage: ./install.sh [--dest <dir>]   (default ~/.agents/skills)
set -eu
command -v node >/dev/null 2>&1 || { echo "SkillOS needs node on PATH" >&2; exit 1; }
here=$(cd "$(dirname "$0")" && pwd)
exec node "$here/scripts/install.mjs" "$@"
