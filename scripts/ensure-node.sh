#!/usr/bin/env bash
# Load nvm so npm/node work in Cursor when they're not in PATH
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
if [[ -s "$NVM_DIR/nvm.sh" ]]; then
  source "$NVM_DIR/nvm.sh"
  if [[ -f .nvmrc ]]; then
    nvm use 2>/dev/null || true
  fi
fi
exec "$@"
