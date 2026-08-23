# Spec: Show-Your-Work Calculator

## Objective
Build a minimal, installable web/PWA calculator for students. Every expression entered produces a clean, step-by-step breakdown of how the answer is reached. The goal is to make the app fast and clear enough that students reach for it daily instead of the built-in phone calculator, while giving teachers a tool they feel confident recommending.

Target users: middle school, high school, and early college students doing arithmetic through basic algebra. Teachers drive adoption.

Success looks like:
- A student can type `2 + 3 * 4` and immediately see the correct answer and a readable order-of-operations breakdown.
- The app installs as a PWA and works offline.
- The step display is understandable without curriculum-specific wording.
- All parser logic is covered by unit tests.

## Tech Stack
- **Framework:** React 18+ with TypeScript
- **Build tool:** Vite
- **Styling:** Tailwind CSS
- **Testing:** Vitest + `@testing-library/react` + `jsdom`
- **Parser:** Built from scratch (tokenizer → parser → evaluator → step generator)
- **PWA:** Vite PWA plugin or custom service worker
- **Package manager:** npm

## Commands
```bash
# Create project (already done; do not re-run)
# npm create vite@latest show-your-work-calculator -- --template react-ts

# Install dependencies
npm install

# Install dev dependencies
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom tailwindcss postcss autoprefixer

# Initialize Tailwind
npx tailwindcss init -p

# Run dev server
npm run dev

# Build for production
npm run build

# Run tests
npm run test
```

## Project Structure
```
show-your-work-calculator/
├── public/
│   └── vite.svg
├── src/
  │   ├── components/
  │   │   ├── App.tsx              # Root layout
  │   │   ├── Calculator.tsx       # Main calculator container (also hosts Practice Mode)
  │   │   ├── Display.tsx          # Current expression and result
  │   │   ├── Keypad.tsx           # Button grid
  │   │   └── StepView.tsx         # Step-by-step breakdown
  │   ├── game/
  │   │   └── problems.ts          # Random arithmetic problem generator
  │   ├── parser/
│   │   ├── tokenizer.ts         # Split input string into tokens
│   │   ├── parser.ts            # Build AST from tokens
│   │   ├── evaluator.ts         # Compute numeric result
│   │   └── steps.ts             # Generate human-readable steps
│   ├── types/
│   │   └── index.ts             # Shared types (Token, ASTNode, Step)
│   ├── utils/
│   │   └── formatter.ts         # Number formatting helpers
│   ├── App.tsx                  # Entry wrapper
│   ├── main.tsx                 # React DOM render
│   ├── index.css                # Tailwind directives + base styles
│   └── vite-env.d.ts
├── tests/
│   ├── parser.test.ts           # Parser + evaluator tests
│   ├── steps.test.ts            # Step generator tests
│   └── problems.test.ts         # Practice problem generator tests
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── manifest.json                # PWA manifest
├── service-worker.ts            # Optional custom SW
└── README.md
```

## Code Style
- **TypeScript strict mode** enabled.
- **Functional components** with explicit return types.
- **File naming:** Components are PascalCase (`StepView.tsx`), utilities are camelCase (`steps.ts`).
- **No `any`**: prefer `unknown` or explicit types.
- **CSS:** Tailwind utility classes only; no custom CSS files except `index.css`.

Example component:
```tsx
import { Expression } from './Display';

export function StepView({ steps }: { steps: Step[] }) {
  return (
    <ol className="space-y-2 text-sm text-gray-700">
      {steps.map((step, i) => (
        <li key={i}>{step.description}</li>
      ))}
    </ol>
  );
}
```

## Testing Strategy
- **Framework:** Vitest with jsdom.
- **Unit tests live** in `tests/` or co-located `*.test.ts` files.
- **Parser tests** cover:
  - Basic arithmetic: `1 + 2`, `3 * 4`
  - Order of operations: `2 + 3 * 4 == 14`
  - Parentheses: `(2 + 3) * 4 == 20`
  - Exponents: `2 ^ 3 == 8`
  - Decimals and negative numbers
  - Error cases: division by zero, malformed expressions
- **Step tests** assert that generated steps are correct and human-readable.
- **Component tests** are optional for the MVP; focus on parser correctness first.

## Boundaries
- **Always:**
  - Write a test for any change to parser/evaluator/steps.
  - Keep the parser in its own module; no inline math in components.
  - Use Tailwind for styling.
  - Support keyboard input on desktop.
- **Ask first:**
  - Adding a new runtime dependency.
  - Changing the parser grammar beyond arithmetic.
  - Adding accounts, sync, or a backend.
  - Changing the project directory structure.
- **Never:**
  - Commit secrets or environment files.
  - Add camera/handwriting input in MVP.
  - Add graphing, algebra solving, or quizzes in MVP.
  - Build separate native iOS/Android apps.

## MVP Scope
In:
- Basic arithmetic: +, −, ×, ÷, parentheses, exponents, order of operations.
- Step-by-step breakdown with one clear explanation per step.
- Practice Mode: random arithmetic problems with answer checking and streak tracking.
- History of recent calculations.
- PWA installability (works offline, responsive on phone/desktop).
- Keyboard input on desktop.

Out for now:
- Advanced math (algebraic solving, calculus, matrices).
- Graphing.
- Handwriting / camera input.
- Accounts, sync, or cloud storage.
- Spaced repetition or curriculum-aligned quizzes beyond the simple practice game.

## Not Doing (and Why)
- **Algebraic equation solving** — Most students’ daily need is evaluating expressions, not solving for x. We can add this later if validation shows demand.
- **Camera / handwriting input** — Heavy technical lift; typed expressions cover the daily-use case and keep the MVP fast to build.
- **Native iOS/Android apps** — PWA gets cross-platform coverage for near-zero extra cost. Build native only if PWA usage proves it.
- **Spaced repetition / curriculum quizzes** — Practice Mode covers the core game loop; richer tutoring features can follow once the habit is proven.

## Success Criteria
- [ ] `npm run build` completes without errors.
- [ ] `npm run test` passes with 100% parser/evaluator/step coverage.
- [ ] PWA manifest and service worker allow installation and offline use.
- [ ] UI is responsive on mobile, tablet, and desktop.
- [ ] Expressions with `+`, `−`, `×`, `÷`, parentheses, exponents, and decimals evaluate correctly and show readable steps.
- [ ] Parser is open-source-ready: clean types, documented public API, no hidden globals.

## Open Questions
- Should calculation history persist across sessions (localStorage) or reset on reload?
- Should exponents use `^` or a dedicated button?
- Should the service worker be custom or generated via a plugin like `vite-plugin-pwa`?
- Should the parser handle fractions (e.g., `1/2`) or decimal-only for the MVP?
