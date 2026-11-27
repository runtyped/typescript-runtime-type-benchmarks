#!/bin/sh
# Build step for the `runtyped` benchmark case.
#
# Runtyped reflects TypeScript types at compile time through its own fork of
# the (Go-based, 7.x) TypeScript compiler, `@runtyped/typescript`. That package
# ships a `tsc` bin which would shadow the project's own `typescript` one, so
# it is installed in this directory rather than in the root `package.json`.
#
# The compiler emits ESM (`@runtyped/type` is an ESM-only package), which
# esbuild then bundles into a self-contained CommonJS module at
# `build/index.js`, loadable on every Node.js version in the CI matrix.
set -e

cd "$(dirname "$0")"

rm -rf build
npm ci --no-audit --no-fund --loglevel=error
node node_modules/@runtyped/typescript/bin/tsc.js -p tsconfig.json
../../node_modules/.bin/esbuild build/tsc/index.js \
  --bundle --platform=node --format=cjs --target=es2021 \
  --outfile=build/index.js --log-level=warning
rm -rf build/tsc
