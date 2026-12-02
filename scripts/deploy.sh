#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

PUBLISH_SH="${HERENOW_PUBLISH_SH:-$HOME/.agents/skills/here-now/scripts/publish.sh}"
if [[ ! -x "$PUBLISH_SH" ]]; then
  echo "error: here.now publish script not found at $PUBLISH_SH" >&2
  echo "Install the skill with: npx skills add heredotnow/skill --skill here-now -g" >&2
  exit 1
fi

npm run build

# Reuse the existing slug recorded in .herenow/state.json unless --slug is passed.
HAS_SLUG_ARG=0
for arg in "$@"; do
  if [[ "$arg" == "--slug" || "$arg" == --slug=* ]]; then
    HAS_SLUG_ARG=1
    break
  fi
done

EXTRA_ARGS=()
if [[ "$HAS_SLUG_ARG" -eq 0 && -f ".herenow/state.json" ]] && command -v jq >/dev/null 2>&1; then
  SAVED_SLUG=$(jq -r '.publishes | keys[0] // empty' .herenow/state.json)
  if [[ -n "$SAVED_SLUG" ]]; then
    EXTRA_ARGS+=(--slug "$SAVED_SLUG")
  fi
fi

exec "$PUBLISH_SH" dist --spa "${EXTRA_ARGS[@]+"${EXTRA_ARGS[@]}"}" "$@"
