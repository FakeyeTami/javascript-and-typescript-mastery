# Milestone 01 — Variables & Types

## Concepts covered

- `var` vs `let` vs `const` — scoping, hoisting, reassignment
- Dynamic typing — values have types, variables don't
- `typeof` operator and its two quirks (null, arrays)
- Type casting — explicit (`Number()`, `String()`, `Boolean()`)
- Implicit coercion and why it's dangerous
- Naming conventions — camelCase, SCREAMING_SNAKE_CASE, PascalCase
- `undefined` vs `null`
- Temporal Dead Zone (TDZ)

## Python → JS equivalents

| Python | JavaScript |
|--------|-----------|
| Dynamic typing | `let x = 5; x = 'hello'` — same behaviour |
| Type hints | TypeScript: `let x: number = 5` |
| `type(x)` | `typeof x` — but `typeof null === 'object'` is a bug |
| None | `null` (intentional empty) and `undefined` (unassigned) |
| `int('5')` | `Number('5')` or `parseInt('5', 10)` |
| `str(5)` | `String(5)` — avoid implicit `5 + ''` |

## Sources

- [javascript.info/variables](https://javascript.info/variables)
- [javascript.info/var](https://javascript.info/var)
- [javascript.info/type-conversions](https://javascript.info/type-conversions)

## Challenges

- `01-typeof-explorer — `describeType(value)` handling null and array quirks`
- `02-type-converter — strict `toStrictNumber`, `toSafeBoolean`, `toDisplayString``
- `03-scope-quiz — predict outputs to test your hoisting mental model`

## Milestone project

Type detective: a script that reads a value and explains exactly what type it is, including edge cases. Runs in Node.js, input from `process.argv`.
