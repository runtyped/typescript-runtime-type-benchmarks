"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assertLoose = assertLoose;
exports.assertStrict = assertStrict;
exports.parseStrict = parseStrict;
exports.parseSafe = parseSafe;
assertLoose.__type = ['input', 'assertLoose', 'P#2!)/"'];
assertStrict.__type = ['assertStrict', 'P)/!'];
parseStrict.__type = [() => __ΩToBeChecked, 'parseStrict', 'Pn!/"'];
parseSafe.__type = ['input', () => __ΩToBeChecked, 'parseSafe', 'P#2!n"/#'];
const Ωt0 = [() => __ΩToBeChecked, 'n!'];
const Ωt1 = [() => __ΩToBeChecked, 'n!'];
const type_1 = require("@deepkit/type");
const __ΩToBeChecked = ['number', 'negNumber', 'maxNumber', 'string', 'longString', 'boolean', 'foo', 'num', 'bool', 'deeplyNested', 'ToBeChecked', 'P\'4!\'4"\'4#&4$&4%)4&P&4\'\'4()4)M4*Mw+y'];
const isToBeChecked = (0, type_1.getValidatorFunction)(void 0, Ωt0);
const safeToBeChecked = (0, type_1.castFunction)(void 0, void 0, Ωt1);
/**
 * Check that an object conforms to the schema.
 *
 * Ignore any extra keys in input objects.
 *
 * Such a validation mode is highly unsafe when used on untrusted input.
 *
 * But not checking for unknown/extra keys in records may provide massive
 * speedups and may suffice in certain scenarios.
 */
function assertLoose(input) {
    if (!isToBeChecked(input))
        throw new Error('wrong type.');
    return true;
}
/**
 * Check that an object conforms to the schema.
 *
 * Raise errors if any extra keys not present in the schema are found.
 */
function assertStrict() {
    throw new Error('not supported.');
}
/**
 * Like parseSafe but throw on unknown (extra) keys in objects.
 */
function parseStrict() {
    throw new Error('not supported.');
}
/**
 * Validate and ignore unknown keys, removing them from the result.
 *
 * When validating untrusted data, unknown keys should always be removed to
 * not result in unwanted parameters or the `__proto__` attribute being
 * maliciously passed to internal functions.
 */
function parseSafe(input) {
    return safeToBeChecked(input);
}
//# sourceMappingURL=index.js.map