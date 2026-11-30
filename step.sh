#!/usr/bin/env bash
set -euo pipefail

step_directory="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
exec node "$step_directory/dist/preflight.cjs"
