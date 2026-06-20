/**
 * Challenge: typeof explorer
 *
 * Problem:
 * Write a function describeType(value) that returns a plain English
 * string describing the type of any value passed in.
 *
 * Requirements:
 *   - null  → 'null' (not 'object')
 *   - []    → 'array' (not 'object')
 *   - NaN   → 'NaN' (not 'number')
 *   - everything else → use typeof result: 'number', 'string', etc.
 *
 * Example:
 *   describeType(42)        // 'number'
 *   describeType('hello')   // 'string'
 *   describeType(null)      // 'null'
 *   describeType([1, 2])    // 'array'
 *   describeType(NaN)       // 'NaN'
 *
 * Edge cases:
 *   - typeof null === 'object' — handle it before the object check
 *   - typeof [] === 'object'   — arrays need their own check
 *   - NaN === NaN is false     — you need a different way to detect it
 *
 * Concepts: typeof, null quirk, Array.isArray, Number.isNaN
 *
 * Spend at least 30 minutes on this before looking anything up.
 */

function describeType(value) {
  // your solution here
}

// Test it yourself — predict the output before running
const tests = [42, 'hello', true, undefined, null, {}, [], function(){}, NaN, Infinity];
for (const val of tests) {
  console.log(val, '→', describeType(val));
}
