<div align="center">

# JavaScript & TypeScript Mastery

**A structured, project-driven self-study repository** — from zero to job-ready, with real code, real projects, and real understanding.

[![Progress](https://img.shields.io/badge/Progress-Active-4ade80?style=flat-square)](./milestones)
[![License](https://img.shields.io/badge/License-MIT-7c3aed?style=flat-square)](./LICENSE)
[![JS](https://img.shields.io/badge/JavaScript-ES2024-f59e0b?style=flat-square&logo=javascript)](https://javascript.info)
[![TS](https://img.shields.io/badge/TypeScript-5.x-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)

</div>

---

## What this is

This repository is my end-to-end learning journal for JavaScript and TypeScript — structured like a course, practiced like a craft. Every milestone has notes written in my own words, challenges solved without AI assistance first, and a project that puts the concepts to real use.

The curriculum is adapted from:
- **[NeetCode.io Python Course](https://neetcode.io)** — rewritten for JS/TS, used as the DSA and fundamentals spine
- **[Jonas Schmedtmann's Complete JS Course](https://www.udemy.com/course/the-complete-javascript-course/)** — for browser APIs, OOP, async, and modern JS
- **[roadmap.sh/javascript](https://roadmap.sh/javascript)** — as the topic checklist and gap-filler
- **[javascript.info](https://javascript.info)** — the primary reference for concept depth
- **[Total TypeScript](https://www.totaltypescript.com)** — for TypeScript-specific mastery

---

## How to read this repo

Each milestone lives in `milestones/XX-topic-name/` and contains four folders:

```
milestones/
└── 01-variables/
    ├── notes/          ← Concept explanations in my own words + code examples
    ├── challenges/     ← Problems to solve (attempt before reading solutions)
    ├── solutions/      ← My worked solutions with explanations
    └── assets/         ← Links, diagrams, cheatsheets
```

**If you're here to learn with me:** Read the notes, attempt each challenge yourself, then compare with my solution. The challenge files contain the problem statement at the top — solutions are in a separate file so you aren't tempted.

**If you're a recruiter or reviewer:** The milestone projects in each section and the capstone projects in `milestones/18-capstone-projects/` are the best place to start. They show applied thinking, not just syntax knowledge.

---

## Milestones

| # | Topic | Core concepts | Project | Status |
|---|-------|--------------|---------|--------|
| 01 | [Variables & Types](./milestones/01-variables/) | `var` `let` `const`, hoisting, type system, type casting | Type detective CLI | 🔄 |
| 02 | [Math & Operators](./milestones/02-math-and-operators/) | Arithmetic, bitwise, logical, assignment, BigInt | Unit converter | ⏳ |
| 03 | [Functions](./milestones/03-functions/) | Declaration vs expression, arrow functions, scope, closures, IIFEs | Calculator with history | ⏳ |
| 04 | [Conditionals](./milestones/04-conditionals/) | if/else, switch, ternary, nullish coalescing, truthy/falsy | Grade classifier | ⏳ |
| 05 | [Loops & Iteration](./milestones/05-loops/) | for, while, for...of, for...in, iterators, break/continue | Pattern printer + FizzBuzz variants | ⏳ |
| 06 | [Strings](./milestones/06-strings/) | Methods, template literals, regex basics, immutability | Password validator | ⏳ |
| 07 | [Arrays & Tuples](./milestones/07-arrays-and-tuples/) | Methods, HOFs, destructuring, spread, typed arrays | Shopping cart | ⏳ |
| 08 | [Sets & WeakSets](./milestones/08-sets/) | Set operations, uniqueness, WeakSet | Unique word counter | ⏳ |
| 09 | [Objects & Maps](./milestones/09-objects-and-maps/) | Prototypes, Map, WeakMap, destructuring, JSON | Contact book CLI | ⏳ |
| 10 | [Types, Equality & Coercion](./milestones/10-type-coercion-and-equality/) | `==` vs `===`, coercion rules, `typeof`, `instanceof` | Type audit tool | ⏳ |
| 11 | [Scope & Closures](./milestones/11-scope-and-closures/) | Lexical scope, closure patterns, `this`, call/apply/bind | Event counter module | ⏳ |
| 12 | [DOM & Events](./milestones/12-dom-and-events/) | DOM APIs, event delegation, bubbling, forms | Interactive quiz app | ⏳ |
| 13 | [Async JavaScript](./milestones/13-async-javascript/) | Event loop, Promises, async/await, fetch, error handling | Weather dashboard | ⏳ |
| 14 | [OOP & Classes](./milestones/14-oop-and-classes/) | Classes, inheritance, private fields, mixins, patterns | Inventory system (OOP) | ⏳ |
| 15 | [Modules & Tooling](./milestones/15-modules-and-tooling/) | ESM, bundlers, npm, linting, testing with Vitest | Modular card game | ⏳ |
| 16 | [TypeScript Fundamentals](./milestones/16-typescript-fundamentals/) | Types, interfaces, generics, utility types, strict mode | Typed REST API client | ⏳ |
| 17 | [TypeScript Advanced](./milestones/17-typescript-advanced/) | Conditional types, mapped types, `infer`, declaration files | Type-safe config library | ⏳ |
| 18 | [Capstone Projects](./milestones/18-capstone-projects/) | Full-stack applied JS/TS | StockSense CLI · Mini Shell · Typed fetch wrapper | ⏳ |

**Status:** 🔄 In progress · ✅ Complete · ⏳ Upcoming

---

## Repository structure

```
js-ts-mastery/
├── milestones/               ← All 18 learning milestones
│   ├── 01-variables/
│   │   ├── notes/
│   │   │   └── 01-naming-conventions.md
│   │   ├── challenges/
│   │   │   └── 01-type-detective.js
│   │   ├── solutions/
│   │   │   └── 01-type-detective.solution.js
│   │   └── assets/
│   │       └── links.md
│   └── ...
├── .github/
│   ├── ISSUE_TEMPLATE/       ← Bug and note issue templates
│   └── PULL_REQUEST_TEMPLATE/
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

---

## How I practice (the system)

Every challenge follows this protocol — no exceptions:

1. **Read the problem** — explain it in plain English before touching code
2. **Work examples by hand** — trace through manually, make my own edge cases
3. **Struggle budget: 30 minutes minimum** — no looking anything up
4. **Brute force first** — write the naive solution in comments/pseudocode first
5. **Optimize** — identify what's slow, improve it
6. **Write the solution** — clean, commented code
7. **Review** — what pattern was this? Add to problem journal

> AI is only used to explain concepts I didn't understand after solving, or to review code I've already written — never to generate solutions.

---

## Git workflow

```bash
# Starting a new milestone
git checkout develop
git pull origin develop
git checkout -b milestone/01-variables

# After completing notes
git add milestones/01-variables/notes/
git commit -m "feat(01): add notes on variable declarations and hoisting"

# After completing challenges
git add milestones/01-variables/challenges/
git commit -m "feat(01): add type detective challenge"

# After completing solutions
git add milestones/01-variables/solutions/
git commit -m "feat(01): solve type detective — typeof + type casting"

# Merge milestone into develop
git checkout develop
git merge milestone/01-variables
git push origin develop

# When milestone group is stable, merge develop into main
git checkout main
git merge develop
git push origin main
```

---

## Resources

| Resource | Use |
|----------|-----|
| [javascript.info](https://javascript.info) | Primary concept reference — the best JS docs in existence |
| [NeetCode.io](https://neetcode.io) | DSA pattern learning and practice problems |
| [roadmap.sh/javascript](https://roadmap.sh/javascript) | Topic checklist and learning order |
| [Total TypeScript](https://www.totaltypescript.com) | TypeScript-specific mastery (Matt Pocock) |
| [MDN Web Docs](https://developer.mozilla.org) | API reference, always open in a tab |
| [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/) | Free advanced TypeScript book |
| [Leetcode](https://leetcode.com) | Algorithm practice — follow the Neetcode 150 list |
| [Type Challenges](https://github.com/type-challenges/type-challenges) | TypeScript type-level puzzles |

---

## License

MIT — see [LICENSE](./LICENSE). Use any of this for your own learning.

