#!/usr/bin/env bash
set -euo pipefail

# Resolve the project directory even when launched from another directory.
cd -- "$(dirname -- "${BASH_SOURCE[0]}")"

bundle install
exec bundle exec jekyll serve --host 127.0.0.1 "$@"
