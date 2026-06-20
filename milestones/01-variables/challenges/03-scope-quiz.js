/**
 * Challenge: scope and hoisting reading quiz
 *
 * This is a READING challenge. For each snippet, write a comment
 * predicting what gets logged BEFORE you run it. Then run it
 * and compare. Where you were wrong, write why.
 *
 * No writing new functions. Just read, predict, verify, understand.
 *
 * Concepts: var hoisting, TDZ, block scope, function hoisting
 */

// ── Snippet A ──────────────────────────────────────────
console.log("── A ──");
var a = 1;
function testA() {
    console.log(a); // predict: ?
    var a = 2;
    console.log(a); // predict: ?
}
testA();
console.log(a); // predict: ?

// ── Snippet B ──────────────────────────────────────────
console.log("── B ──");
let b = "outer";
if (true) {
    let b = "inner";
    console.log(b); // predict: ?
}
console.log(b); // predict: ?

// ── Snippet C ──────────────────────────────────────────
console.log("── C ──");
console.log(typeof c); // predict: ?
var c = "hello";

// ── Snippet D — uncomment to test ─────────────────────
// What happens? Why? Write your prediction as a comment first.
// console.log(d);
// let d = 'hello';

// ── Snippet E ──────────────────────────────────────────
console.log("── E ──");
console.log(square(4)); // predict: ?
function square(n) {
    return n * n;
}

// ── Snippet F ──────────────────────────────────────────
console.log("── F ──");
console.log(cube(3)); // predict: ?
const cube = (n) => n ** 3;
