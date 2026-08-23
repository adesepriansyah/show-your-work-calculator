# Tasks: Show-Your-Work Calculator

- [x] Task: Scaffold Vite + React + TypeScript project
  - Acceptance: `npm install` works; `npm run dev` starts the dev server; `npm run test` runs Vitest.
  - Verify: `npm run test` exits cleanly (even if no tests yet).
  - Files: `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx`, `src/App.tsx`

- [x] Task: Configure Tailwind CSS and base styles
  - Acceptance: Tailwind directives are in `src/index.css`; a sample element renders with Tailwind classes.
  - Verify: Run dev server and confirm styling applies.
  - Files: `tailwind.config.js`, `postcss.config.js`, `src/index.css`

- [x] Task: Define shared math types
  - Acceptance: Token, AST node, and Step types exist in `src/types/index.ts`.
  - Verify: `npm run test` compiles with type imports.
  - Files: `src/types/index.ts`

- [x] Task: Implement tokenizer with tests
  - Acceptance: Tokenizer converts strings like `"2 + 3 * 4"` into a token array.
  - Verify: `tests/tokenizer.test.ts` passes.
  - Files: `src/parser/tokenizer.ts`, `tests/tokenizer.test.ts`

- [x] Task: Implement parser with tests
  - Acceptance: Parser builds an AST with correct precedence for `+`, `−`, `×`, `÷`, `^`, and parentheses.
  - Verify: `tests/parser.test.ts` passes.
  - Files: `src/parser/parser.ts`, `tests/parser.test.ts`

- [x] Task: Implement evaluator with tests
  - Acceptance: Evaluator computes the numeric result from the AST.
  - Verify: `tests/evaluator.test.ts` passes.
  - Files: `src/parser/evaluator.ts`, `tests/evaluator.test.ts`

- [x] Task: Implement step generator with tests
  - Acceptance: `evaluateWithSteps(expr)` returns `{ result, steps }` with human-readable steps.
  - Verify: `tests/steps.test.ts` passes.
  - Files: `src/parser/steps.ts`, `tests/steps.test.ts`

- [x] Task: Build UI components
  - Acceptance: Display, Keypad, StepView, and Calculator render and handle input.
  - Verify: Manual dev-server check + basic component tests if added.
  - Files: `src/components/*.tsx`

- [x] Task: Add PWA manifest and service worker
  - Acceptance: App has `manifest.json`, service worker registers, and build produces PWA assets.
  - Verify: `npm run build` succeeds; Lighthouse PWA audit shows installable.
  - Files: `public/manifest.json`, `public/service-worker.js`, `index.html`

- [x] Task: Final verification and README
  - Acceptance: `npm run test` passes, `npm run build` succeeds, README documents setup.
  - Verify: Run full test and build commands.
  - Files: `README.md`
