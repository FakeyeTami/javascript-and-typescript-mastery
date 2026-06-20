/**
 * Solution: typeof definer
 *
 * Approach: Handle special cases (null, arrays, NaN) before falling through
 *           to the general typeof check.
 *
 * Time:  O(1) — single value check
 * Space: O(1)
 *
 * Key insight: typeof has two well-known quirks:
 *   1. typeof null === 'object' — must check null explicitly
 *   2. typeof [] === 'object' — use Array.isArray() to differentiate
 */

function describeType(value) {
    if (value === null) return "null";

    if (Array.isArray(value)) return "array";

    if (typeof value === "number" && Number.isNaN(value)) return "NaN";

    return typeof value;
}

const tests = [
    42,
    "hello",
    true,
    undefined,
    null,
    {},
    [],
    function () {},
    NaN,
    Infinity,
];
for (const val of tests) {
    console.log(val, "→", describeType(val));
}
