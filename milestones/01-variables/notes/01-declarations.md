# Variable declarations: `var`, `let`, `const`

> Reference: [javascript.info/variables](https://javascript.info/variables)

## What they are

Variables are named containers for values. JS has three keywords each with different rules.

## `const` — use by default

```js
const PI = 3.14159;
PI = 3; // TypeError: Assignment to constant variable

// const prevents reassignment of the binding, NOT mutation of the value
const user = { name: "Maya" };
user.name = "Lena"; // fine — the object itself is mutable
user = {}; // TypeError — the binding is const
```

## `let` — when you need to reassign a variable

```js
let score = 0;
score = 10; // fine

if (true) {
    let blockVar = "only here";
}
console.log(blockVar); // ReferenceError — let is block-scoped
```

## `var` — legacy code, never use it

`var` is function-scoped (not block-scoped) and hoisted as `undefined`. Both cause bugs.

```js
var x = 1;
if (true) {
    var x = 2; // same variable — var ignores blocks
}
console.log(x); // 2 — probably not what you wanted
```

## Dynamic typing

The value has a type. The variable does not.

```js
let thing = 42; // number
thing = "hello"; // string
thing = true; // boolean
```

## `typeof`

```js
typeof 42; // 'number'
typeof "hello"; // 'string'
typeof true; // 'boolean'
typeof undefined; // 'undefined'
typeof null; // 'object'  ← historic bug — null is NOT an object
typeof {}; // 'object'
typeof []; // 'object'  ← arrays are objects
typeof function () {}; // 'function'
```

## Naming conventions

```js
let firstName = "Kwame"; // camelCase for variables/functions
const MAX_RETRIES = 3; // SCREAMING_SNAKE_CASE for fixed constants
class UserAccount {} // PascalCase for classes
```

## Empty variables

```js
let name; // undefined — declared but not assigned
let data = null; // intentionally empty
```

---

## Key takeaway

`const` by default. `let` when you need to reassign a variables. Never `var`. `typeof null === 'object'` is a known JS bug — check `=== null` explicitly.
