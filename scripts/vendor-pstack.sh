#!/usr/bin/env bash
# Copies pstack skills from cursor/plugins at the commit in .cursor/skills/PSTACK_VERSION.
# Usage: scripts/vendor-pstack.sh [sha]   (a sha argument also rewrites PSTACK_VERSION)
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
version_file="$root/.cursor/skills/PSTACK_VERSION"
sha="${1:-$(tr -d '[:space:]' < "$version_file")}"
if [[ ! "$sha" =~ ^[0-9a-f]{40}$ ]]; then
  echo "expected a 40-character commit sha, got '$sha'" >&2
  exit 1
fi

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
git -C "$work" init -q
git -C "$work" remote add origin https://github.com/cursor/plugins.git
git -C "$work" fetch -q --depth 1 origin "$sha"
git -C "$work" checkout -q FETCH_HEAD

find "$root/.cursor/skills" -mindepth 1 -maxdepth 1 ! -name PSTACK_VERSION -exec rm -rf {} +
cp -R "$work/pstack/skills/." "$root/.cursor/skills/"
printf '%s\n' "$sha" > "$version_file"
echo "vendored pstack skills at $sha"
