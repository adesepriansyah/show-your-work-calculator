# Implementation Plan: Show-Your-Work Calculator

## Goal
Build the MVP defined in `SPEC.md`: a React + TypeScript + Vite PWA calculator that evaluates arithmetic expressions and shows a step-by-step breakdown.

## Components and Dependencies

| Module | Responsibility | Depends on |
|---|---|---|
| scaffold | Vite project, Tailwind, Vitest | — |
| types | Shared TypeScript interfaces | — |
| tokenizer | Split expression string into tokens | types |
| parser | Build AST from tokens | types, tokenizer |
| evaluator | Compute numeric result from AST | types, parser |
| steps | Generate human-readable step list | types, evaluator |
| ui | React components and styling | types, tokenizer, parser, evaluator, steps |
| pwa | Manifest, service worker, installability | ui |
| docs | README, final spec updates | all |

## Build Order
1. **scaffold** — Create the Vite project and configure tooling.
2. **types, tokenizer, parser, evaluator, steps** — Build and test the core math engine bottom-up.
3. **ui** — Wire the engine into React components.
4. **pwa** — Add manifest and service worker.
5. **docs** — README and final verification.

## Risks and Mitigations
- **Parser edge cases:** Use test-driven development; every operator and edge case gets a unit test before implementation.
- **Step readability:** Keep wording generic; generate one plain-English sentence per simplification.
- **PWA complexity:** Start with a static manifest and a minimal service worker; skip advanced caching strategies.

## Parallel Work
- UI components can be stubbed while the parser is being built, then wired up once `evaluateWithSteps` is ready.
- PWA assets can be created once the UI exists.

## Verification Checkpoints
- [ ] `npm run test` passes after the math engine is complete.
- [ ] `npm run build` succeeds after the UI is wired.
- [ ] PWA installability verified after manifest/service worker are added.
