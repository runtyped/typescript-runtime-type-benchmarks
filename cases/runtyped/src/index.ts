// `@runtyped/type` is a root dependency; `../package.json` only isolates the
// runtyped compiler (see `../build.sh`).
/* eslint-disable n/no-extraneous-import */
import {
  deserializeFunction,
  typeGuard,
  typeGuardStrict,
} from '@runtyped/type';
/* eslint-enable n/no-extraneous-import */

// Runtyped reflects this interface at compile time (via the runtyped
// TypeScript compiler, see `../build.sh`); the functions below are JIT-built
// from that reflected type on first use.
export interface ToBeChecked {
  number: number;
  negNumber: number;
  maxNumber: number;
  string: string;
  longString: string;
  boolean: boolean;
  deeplyNested: {
    foo: string;
    num: number;
    bool: boolean;
  };
}

// Allows unknown keys.
const isLoose = typeGuard<ToBeChecked>();

// Rejects unknown keys, nested objects included.
const isStrict = typeGuardStrict<ToBeChecked>();

// Builds a fresh object holding the declared properties only. It is run on
// data that already passed `isLoose`, so its (loose, coercing) conversions
// never kick in: `cast()` would coerce e.g. "5" into 5, which no other case
// in this benchmark does.
const strip = deserializeFunction<ToBeChecked>();

export function assertLoose(input: unknown): boolean {
  if (!isLoose(input)) throw new Error('wrong type.');
  return true;
}

export function assertStrict(input: unknown): boolean {
  if (!isStrict(input)) throw new Error('wrong type.');
  return true;
}

export function parseSafe(input: unknown): ToBeChecked {
  if (!isLoose(input)) throw new Error('wrong type.');
  return strip(input);
}

export function parseStrict(input: unknown): ToBeChecked {
  if (!isStrict(input)) throw new Error('wrong type.');
  return input;
}
