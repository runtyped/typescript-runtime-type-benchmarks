import { test, describe, expect } from 'vitest';
import { getRegisteredBenchmarks } from '../benchmarks';
import { cases } from '../cases';

// all cases need to be imported here because vitest cannot pick up dynamically
// imported `test` and `describe`
import '../cases/ajv';
import '../cases/arktype';
import '../cases/ata';
import '../cases/ata-aot';
import '../cases/deepkit';
import '../cases/runtyped';
import '../cases/sinclair-typebox-ahead-of-time';
import '../cases/spectypes';
import '../cases/ts-runtime-checks';
import '../cases/type-predicate-generator';
import '../cases/typia';
import '../cases/zod';

test('all cases must have been imported in tests', () => {
  expect(
    new Set<string>(
      getRegisteredBenchmarks().flatMap(pair =>
        pair[1].map(b => b.moduleName.split(' ')[0]),
      ),
    ).size,
  ).toBe(cases.length);
});

getRegisteredBenchmarks().forEach(([benchmarkId, benchmarkCases]) => {
  describe(benchmarkId, () => {
    benchmarkCases.forEach(c => c.test(describe, expect, test));
  });
});
