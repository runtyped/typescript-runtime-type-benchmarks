import {
  isLoose,
  isStrict,
  parseSafe,
  // Import the built module explicitly (not the `./build` directory): the
  // directory also contains `index.d.ts`, which some resolvers (e.g. Vitest's)
  // pick ahead of `index.js`, yielding a types-only module with no runtime.
} from './build/index.js';
import { addCase } from '../../benchmarks';

// The guards are called straight from the case, as the other cases call their
// validators: an extra wrapper function costs a level of inlining depth, which
// JavaScriptCore (Bun) limits.
addCase('runtyped', 'parseSafe', data => parseSafe(data));
addCase('runtyped', 'parseStrict', data => {
  if (!isStrict(data)) throw new Error('wrong type.');
  return data;
});
addCase('runtyped', 'assertLoose', data => {
  if (!isLoose(data)) throw new Error('wrong type.');
  return true;
});
addCase('runtyped', 'assertStrict', data => {
  if (!isStrict(data)) throw new Error('wrong type.');
  return true;
});
