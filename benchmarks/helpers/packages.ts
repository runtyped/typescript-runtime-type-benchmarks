import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The npm package whose installed version is reported for each benchmarked
 * module, keyed by the module name the cases register under.
 */
export const MODULE_PACKAGES: { [moduleName: string]: string } = {
  ajv: 'ajv',
  arktype: 'arktype',
  ata: 'ata-validator',
  'ata-(ahead-of-time)': 'ata-validator',
  deepkit: '@deepkit/type',
  runtyped: '@runtyped/type',
  '@sinclair/typebox-(ahead-of-time)': '@sinclair/typebox',
  spectypes: 'spectypes',
  'ts-runtime-checks': 'ts-runtime-checks',
  'type-predicate-generator': 'type-predicate-generator',
  typia: 'typia',
  'zod (compiled)': 'zod',
};

const versionCache = new Map<string, string | undefined>();

/**
 * The version of the package installed for a benchmarked module, read from
 * its package.json in node_modules (package exports may hide it from
 * require.resolve).
 */
export function getModuleVersion(
  rootDir: string,
  moduleName: string,
): string | undefined {
  const packageName = MODULE_PACKAGES[moduleName];

  if (!packageName) {
    console.warn('no npm package known for benchmarked module', moduleName);
    return undefined;
  }

  if (!versionCache.has(packageName)) {
    let version: string | undefined;

    try {
      version = JSON.parse(
        readFileSync(
          join(rootDir, 'node_modules', packageName, 'package.json'),
        ).toString(),
      ).version;
    } catch {
      console.warn('could not read the installed version of', packageName);
    }

    versionCache.set(packageName, version);
  }

  return versionCache.get(packageName);
}
