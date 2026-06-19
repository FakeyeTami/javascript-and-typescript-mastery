# Contributing

This is primarily a personal learning repository, but contributions that fix errors, improve explanations, or add better challenge solutions are welcome.

## Branching strategy

```
main          ← stable, only merged from develop when a milestone group is complete
develop       ← working branch, merged into from milestone branches
milestone/XX  ← per-milestone work (notes + challenges + solutions)
fix/XX        ← corrections to existing notes or solutions
```

**Branch naming:**

```bash
milestone/01-variables
milestone/13-async-javascript
fix/03-closure-explanation
fix/07-array-method-typo
```

## Commit message format

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
type(scope): short description

# Types
feat     → new notes, challenges, or solutions
fix      → correction to existing content
docs     → README or CONTRIBUTING updates
refactor → rewriting a solution without changing the outcome
test     → adding or fixing challenge test cases
chore    → repo config, .gitignore, tooling

# Scope = milestone number
feat(01): add notes on let vs const hoisting behaviour
feat(07): add array flattening challenge
fix(11): correct closure example — variable was mutable
docs: update resource table in README
```

## Workflow

```bash
# 1. Clone
git clone https://github.com/YOUR_USERNAME/js-ts-mastery.git
cd js-ts-mastery

# 2. Create a branch from develop
git checkout develop
git pull origin develop
git checkout -b milestone/01-variables

# 3. Make changes

# 4. Commit clearly
git add milestones/01-variables/notes/
git commit -m "feat(01): add naming conventions and hoisting notes"

# 5. Push
git push origin milestone/01-variables

# 6. Open a PR into develop
```

## Notes guidelines

- Write explanations in your own words — not copied from MDN or javascript.info
- Every concept gets a working code example you wrote yourself
- Code blocks use triple backticks with the language tag (`js`, `ts`)
- Headings follow sentence case (not Title Case)
- Include a "Key takeaway" section at the bottom of each note file
- Cross-reference the relevant javascript.info section at the top

**Note file template:**

```md
# Topic name

> Reference: [javascript.info/topic](https://javascript.info/topic)

## What it is

Plain English explanation.

## How it works

\`\`\`js
// Working code example
\`\`\`

## Gotchas

What trips people up.

## Key takeaway

One sentence that captures the most important idea.
```

## Challenge guidelines

- Problem statement at the top as a comment block
- No solution code in the challenge file — that goes in `solutions/`
- Include at least one example input/output
- Include at least one edge case to consider

**Challenge file template:**

```js
/**
 * Challenge: Descriptive name
 * 
 * Problem:
 * Plain English description of what to solve.
 * 
 * Example:
 *   Input:  [1, 2, 3]
 *   Output: 6
 * 
 * Edge cases to consider:
 *   - Empty input
 *   - Single element
 *   - Negative numbers
 * 
 * Concepts practiced: arrays, reduce, edge cases
 * 
 * Attempt this yourself before looking at solutions/
 */

// Your solution here
```

## Solution guidelines

- Begin with a comment explaining the approach and time/space complexity
- If there are multiple approaches, include brute force first, then optimized
- Comments explain *why*, not *what*

```js
/**
 * Solution: Descriptive name
 * 
 * Approach: Hash map for O(1) complement lookup
 * Time: O(n)   — single pass through the array
 * Space: O(n)  — hash map stores up to n entries
 * 
 * Brute force would be O(n²) — nested loops checking every pair.
 * The insight: for each number x, we need (target - x).
 * Store seen numbers in a Map so we can check in O(1).
 */
```

## Code style

- 2-space indentation
- Single quotes for strings in JS, double quotes are fine in TS (or use Prettier defaults)
- Meaningful variable names — `userAge` not `ua`, `index` not `i` in explanatory code
- `const` by default, `let` only when reassignment is needed, never `var`
- Arrow functions for callbacks, `function` keyword for named top-level functions

