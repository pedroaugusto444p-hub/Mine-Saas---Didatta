#!/bin/bash
set -a
if [ -f "$(dirname "$0")/.env" ]; then
  source "$(dirname "$0")/.env"
fi
set +a
exec node --enable-source-maps ./dist/index.mjs
