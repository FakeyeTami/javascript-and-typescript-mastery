# Hoisting

> Reference: [javascript.info/var](https://javascript.info/var)

## What it is

JS moves declarations to the top of their scope before running. Only the declaration moves the assignment stays.

## `var` — hoisted as `undefined`

```js
console.log(name); // undefined — no error, but wrong
var name = "Adisa";
```

## `let` and `const`

Also hoisted, but inaccessible until the declaration line. Accessing early throws `ReferenceError`.

```js
console.log(age); // ReferenceError: Cannot access 'age' before initialization
let age = 25;
```

## Function declarations — fully hoisted

```js
greet("Kofi"); // works — function declaration is fully hoisted

function greet(name) {
    console.log("Hello, " + name);
}
```

Function expressions and arrows are NOT fully hoisted:

```js
sayHi(); // TypeError: sayHi is not a function
var sayHi = function () {
    console.log("hi");
};
```

---

## Key takeaway

`var` silently returns `undefined` before assignment. `let`/`const` throw loudly. Function declarations hoist completely; expressions do not. Use `const`/`let` to make bugs visible.
