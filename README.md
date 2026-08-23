# Show Your Work Calculator

A minimal, installable PWA calculator for students. Every expression shows a step-by-step breakdown of how the answer is reached.

## Quick start

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Test

```bash
npm run test
```

## Features

- Basic arithmetic: `+`, `−`, `×`, `÷`, parentheses, exponents.
- Step-by-step breakdown with plain-English explanations.
- PWA installability and offline support.
- Keyboard and button input.
- Responsive layout.

## Project structure

```
src/
  components/      React UI components
  parser/          Expression tokenizer, parser, evaluator, and step generator
  types/           Shared TypeScript types
  utils/           Number formatting helpers
tests/             Unit tests for the math engine
```

## Tech stack

- React + TypeScript
- Vite
- Tailwind CSS
- Vitest
