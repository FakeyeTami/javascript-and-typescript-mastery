// ── Snippet A ──────────────────────────────────────────
console.log("── A ──");
var a = 1;
function testA() {
    console.log(a); // predict: undefined
    var a = 2;
    console.log(a); // predict: 2
}
testA();
console.log(a); // predict: 1

// ── Snippet B ──────────────────────────────────────────
console.log("── B ──");
let b = "outer";
if (true) {
    let b = "inner";
    console.log(b); // predict: inner
}
console.log(b); // predict: outer

// ── Snippet C ──────────────────────────────────────────
console.log("── C ──");
console.log(typeof c); // predict: undefined
var c = "hello";

// ── Snippet D — uncomment to test ─────────────────────
// What happens? Why? Write your prediction as a comment first.
// console.log(d);
// let d = 'hello';

// ── Snippet E ──────────────────────────────────────────
console.log("── E ──");
console.log(square(4)); // predict: 16
function square(n) {
    return n * n;
}

// ── Snippet F ──────────────────────────────────────────
console.log("── F ──");
console.log(cube(3)); // predict: error
const cube = (n) => n ** 3;
