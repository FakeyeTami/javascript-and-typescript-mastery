/**
 * Solution: type converter
 *
 * Approach: Handle special cases (null, arrays) and empty string ("") before
 *           falling through to the explicity type converter
 *
 * Time: O(1) - single value check
 * Space: O(1)
 *
 * Key insight: typeof has two well-known quirks:
 *   1. typeof null === 'object' — must check null explicitly
 *   2. typeof [] === 'object' — use Array.isArray() to differentiate
 */

function toStrictNumber(value) {
    if (value === "") return NaN;

    return Number(value);
}

console.log(toStrictNumber("11"));
console.log(toStrictNumber(""));
console.log(toStrictNumber(true));

function toSafeBoolean(value) {
    return Boolean(value);
}

console.log(toSafeBoolean(0));
console.log(toSafeBoolean([]));
console.log(toSafeBoolean(NaN));

function toDisplayString(value) {
    if (value === null) return "null";

    if (Array.isArray(value)) return `Array(${value.length})`;

    return String(typeof value);
}

console.log(toDisplayString(null));
console.log(toDisplayString([1, 2, 3]));
console.log(toDisplayString({}));
console.log(toDisplayString(42));
