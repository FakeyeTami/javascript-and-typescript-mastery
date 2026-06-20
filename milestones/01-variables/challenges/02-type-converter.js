/**
 * Challenge: type converter
 *
 * Problem:
 * Implement three conversion functions:
 *
 * 1. toStrictNumber(value)
 *    Converts value to number. Empty string should return NaN (not 0).
 *    Hint: Number('') returns 0 — that's the loose behaviour. Be stricter.
 *
 * 2. toSafeBoolean(value)
 *    Returns the boolean truthiness of any value.
 *    No tricks — JS already has this concept. Just make it explicit.
 *
 * 3. toDisplayString(value)
 *    Returns a human-readable string:
 *    - null       → 'null'
 *    - undefined  → 'undefined'
 *    - [1, 2, 3]  → 'Array(3)'
 *    - {}         → 'Object'
 *    - everything else → String(value)
 *
 * Examples:
 *   toStrictNumber('42')      // 42
 *   toStrictNumber('')        // NaN  ← stricter than Number()
 *   toStrictNumber(true)      // 1
 *   toSafeBoolean(0)          // false
 *   toSafeBoolean([])         // true  ← empty array is truthy!
 *   toSafeBoolean(NaN)        // false
 *   toDisplayString(null)     // 'null'
 *   toDisplayString([1,2,3])  // 'Array(3)'
 *   toDisplayString({})       // 'Object'
 *   toDisplayString(42)       // '42'
 *
 * Concepts: Number(), Boolean(), String(), Array.isArray, typeof
 */

function toStrictNumber(value) {
  // your solution here
}

function toSafeBoolean(value) {
  // your solution here
}

function toDisplayString(value) {
  // your solution here
}
