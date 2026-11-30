# 📊 Benchmark Comparison of Packages with Runtime Validation and TypeScript Support

- - - -
**⚡⚠ Benchmark results have changed after switching to isolated node processes for each benchmarked package, see [#864](https://github.com/moltar/typescript-runtime-type-benchmarks/issues/864) ⚠⚡**
- - - -

## Benchmark Results

[![Fastest Packages - click to view details](docs/results/preview.svg)](https://moltar.github.io/typescript-runtime-type-benchmarks)

[click here for result details](https://moltar.github.io/typescript-runtime-type-benchmarks)

## Packages Compared

* [ajv](https://ajv.js.org/)
* [ArkType](https://github.com/arktypeio/arktype)
* [ata-validator](https://github.com/ata-core/ata-validator)
* [ata-validator (ahead-of-time)](https://github.com/ata-core/ata-validator)
* [deepkit](https://deepkit.io/)
* [runtyped](https://github.com/runtyped/runtyped)
* [@sinclair/typebox (ahead-of-time)](https://github.com/sinclairzx81/typebox)
* [spectypes](https://github.com/iyegoroff/spectypes)
* [ts-runtime-checks](https://github.com/GoogleFeud/ts-runtime-checks)
* [type-predicate-generator](https://github.com/peter-leonov/typescript-predicate-generator)
* [typia](https://github.com/samchon/typia)
* [zod (compiled)](https://zod.dev/compile)

## Criteria

### Validation

These packages are capable of validating the data for type correctness.

E.g. if `string` was expected, but a `number` was provided, the validator should fail.

### Interface

It has a validator function or method that returns a valid type casted value or throws.

```ts
const data: any = {}

// `res` is now type casted to the right type
const res = isValid(data)
```

Or it has a type guard function that in a truthy block type casts the value.

```ts
const data: any = {}

function isMyDataValid(data: any) {
  // isValidGuard is the type guard function provided by the package
  if (isValidGuard(data)) {
    // data here is "guarded" and therefore inferred to be of the right type
    return data
  }

  throw new Error('Invalid!')
}

// `res` is now type casted to the right type
const res = isMyDataValid(data)
```

## Local Development

### Commands

#### Benchmarks

* `npm run start` - run benchmarks for all modules using Node.js
* `npm run start:bun` - run benchmarks for all modules using bun
* `npm run start run zod arktype typia` - run benchmarks only for a few selected modules

#### Tests

* `npm run test` - run build process and tests for all modules
* `npm run test:build` - run build process for all modules

#### Benchmark Viewer

A basic preact+vite app lives in [`/docs`](/docs).
It is deployed via github pages whenever something has been pushed to the main branch.

```sh
cd docs

npm run dev     # develop / view results
npm run build   # build
npm run preview # preview the build
```

When viewing results locally, you will need to restart the app whenever the
results are updated.

#### Linting

* `npm run lint` - lint all files
* `npm run lint:fix` - lint all files and fix errors

#### Misc

* `npm run download-packages-popularity` - download popularity data from npmjs.com

### Debugging

#### Node.js

* Use [nvm](https://github.com/nvm-sh/nvm) to switch to a specific Node.js version
* `nvm use x` - switch to Node.js x.x
* `nvm use 18` - switch to Node.js 18.x
* `nvm use 20` - switch to Node.js 20.x

#### Bun

* Use `curl -fsSl https://bun.sh/install | bash -s "bun-v1.0.x"` to switch to a specific bun version
* `curl -fsSl https://bun.sh/install | bash -s "bun-v1.1.43"` - switch to bun 1.1.43

#### Deno

* Use `deno upgrade x.x.x` to switch to a specific Deno version
* `deno upgrade stable` - switch to Deno x.x.x

## Adding new runtime version

The benchmarked Node.js, Bun and Deno versions are all listed in
[`runtimes.json`](runtimes.json), and nowhere else: the CI matrices in
`.github/workflows/pr.yml` and `.github/workflows/release.yml`, the versions
the results page loads and the preview graph all read them from there.

* Each entry is a version as accepted by the runtime's GitHub setup action
  (`actions/setup-node`, `oven-sh/setup-bun`, `denoland/setup-deno`), such as
  `26.x` for Node.js.
* Results are stored per Node.js and Deno major version, and per Bun
  major.minor version (e.g. `docs/results/bun-1.2.json`), so list at most one
  version for each of those.
* The first Node.js version is the one the preview graph in this readme is
  generated from, and the one the results page selects by default.

## Test cases

* **Safe Parsing**
  * Checks the input object against a schema and returns it.
  * Raises an error if the input object does not conform to the schema (e.g., a type mismatch or missing attribute).
  * Removes any extra keys in the input object that are not defined in the schema.

* **Strict Parsing**
  * Checks the input object against a schema and returns it.
  * Raises an error if the input object does not conform to the schema (e.g., a type mismatch or missing attribute).
  * Raises an error if the input object contains extra keys.

* **Loose Assertion**
  * Checks the input object against a schema.
  * Raises an exception if the input object does not match the schema.
  * Allows extra keys without raising errors.
  * Returns true if data is valid.

* **Strict Assertion**
  * Checks the input object against a schema.
  * Raises an exception if the input object does not match the schema.
  * Raises an error if the input object or any nested input objects contain extra keys.
  * Returns true if data is valid.

## Contributors

<a href="https://github.com/moltar/typescript-runtime-type-benchmarks/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=moltar/typescript-runtime-type-benchmarks" />
</a>
