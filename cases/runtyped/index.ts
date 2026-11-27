import {
  assertLoose,
  assertStrict,
  parseSafe,
  parseStrict,
  // Import the built module explicitly (not the `./build` directory): the
  // directory also contains `index.d.ts`, which some resolvers (e.g. Vitest's)
  // pick ahead of `index.js`, yielding a types-only module with no runtime.
} from './build/index.js';
import { addCase } from '../../benchmarks';

addCase('runtyped', 'parseSafe', data => parseSafe(data));
addCase('runtyped', 'parseStrict', data => parseStrict(data));
addCase('runtyped', 'assertLoose', data => assertLoose(data));
addCase('runtyped', 'assertStrict', data => assertStrict(data));
