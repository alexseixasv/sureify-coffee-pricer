# Sureify Assessment – Coffee Pricer

This project implements the coffee pricing function described in the assessment using TypeScript, with a focus on maintainability and immutability.

## Approach

The solution follows the exact interface provided and models the pricing logic as a small, stateful function.  
A declarative structure was used to map selections to state transitions, avoiding conditional branching and keeping the logic easy to extend.

Immutability is preserved through immutable state updates and controlled state transitions inside the pricer instance.

## Structure

- `src/domain/coffee/pricer.ts` — core pricing logic
- `src/domain/coffee/pricer.test.ts` — tests (includes the required scenario)
- `src/demo` — minimal React demo to showcase usage

## Running locally

```bash
npm install
npm run dev
```

## Running tests

```bash
npx vitest run
```

## Notes

- The implementation strictly follows the provided function signature
- No input validation was added, as instructed
- The React UI is included only to demonstrate how the pricer can be used
