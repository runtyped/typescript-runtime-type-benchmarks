#!/bin/sh
# Build step for the `typia` benchmark case.
#
# Since v15, typia's transform only runs under `ttsc`, a TypeScript-Go
# compiler host that requires a newer `typescript` (>= 6) than the project's
# own 5.x one, which other cases (ts-runtime-checks, type-predicate-generator,
# deepkit) still depend on. `ttsc` and its `typescript` are therefore installed
# in this directory rather than in the root `package.json`. `typia` itself is
# resolved from the root `node_modules`.
#
# On first use ttsc compiles typia's Go plugin with its bundled Go SDK, which
# can take a couple of minutes. The result is cached in
# node_modules/.cache/ttsc, so `npm ci` (which would wipe it) only runs when
# the lockfile has changed since the last install.
set -e

cd "$(dirname "$0")"

rm -rf build
if [ ! -x node_modules/.bin/ttsc ] || [ package-lock.json -nt node_modules/.package-lock.json ]; then
  npm ci --no-audit --no-fund --loglevel=error
fi
node_modules/.bin/ttsc -p tsconfig.json
