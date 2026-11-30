export const cases = [
  'ajv',
  'arktype',
  'ata',
  'ata-aot',
  'deepkit',
  'runtyped',
  'sinclair-typebox-ahead-of-time',
  'spectypes',
  'ts-runtime-checks',
  'type-predicate-generator',
  'typia',
  'zod',
] as const;

export type CaseName = (typeof cases)[number];

export async function importCase(caseName: CaseName) {
  await import('./' + caseName);
}
