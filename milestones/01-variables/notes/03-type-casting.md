# Type casting

> Reference: [javascript.info/type-conversions](https://javascript.info/type-conversions)

## Explicit

```js
// To number
Number("42"); // 42
Number(""); // 0
Number("hello"); // NaN
Number(true); // 1
Number(false); // 0
Number(null); // 0
Number(undefined) + // NaN
    "42"; // 42 — unary + shorthand

// To string
String(42); // '42'
String(null); // 'null'
String(undefined); // 'undefined'

// To boolean
Boolean(0); // false — falsy
Boolean(""); // false — falsy
Boolean(null); // false — falsy
Boolean(undefined); // false — falsy
Boolean(NaN); // false — falsy
Boolean({}); // true  — empty object is TRUTHY
Boolean([]); // true  — empty array is TRUTHY

// parseInt / parseFloat — more lenient than Number()
parseInt("42px"); // 42 — stops at first non-numeric char
Number("42px"); // NaN — strict, whole string must be numeric
parseInt("0xff", 16); // 255 — radix as second argument
```

## Implicit coercion — JS does it automatically

```js
"5" + 3; // '53'  — + with a string triggers concatenation
"5" - 3; // 2     — - triggers numeric conversion
"5" * "3"; // 15    — both coerced to number

0 == false; // true  — loose equality coerces
"" == false; // true
null == undefined; // true — special case

// Use === to avoid this entirely
0 === false; // false
```

## NaN

```js
Number.isNaN(NaN); // true  — correct check
Number.isNaN("hello"); // false — does NOT coerce first
isNaN("hello"); // true  — global isNaN() DOES coerce — avoid it
NaN === NaN; // false — NaN is never equal to itself
```

---

## Key takeaway

Explicit is always safer than implicit coercion. Use `Number()`, `String()`, `Boolean()` explicitly. Use `===` not `==`. Use `Number.isNaN()` not the global `isNaN()`.
