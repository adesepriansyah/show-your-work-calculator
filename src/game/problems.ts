import type { Problem } from '../types/index.ts'

export interface ProblemOptions {
  max?: number
  operators?: ('+' | '-' | '*' | '/')[]}

export function generateProblem(options: ProblemOptions = {}): Problem {
  const max = options.max ?? 12
  const operators = options.operators ?? ['+', '-', '*', '/']

  const operator = operators[Math.floor(Math.random() * operators.length)]
  let left = randomInt(0, max)
  let right = randomInt(0, max)

  if (operator === '-') {
    // Avoid negative results for simplicity
    if (left < right) {
      ;[left, right] = [right, left]
    }
  }

  if (operator === '/') {
    // Ensure integer result and avoid division by zero
    right = randomInt(1, max)
    const answer = randomInt(0, max)
    left = answer * right
  }

  const expression = `${left} ${operator} ${right}`
  let answer: number
  switch (operator) {
    case '+':
      answer = left + right
      break
    case '-':
      answer = left - right
      break
    case '*':
      answer = left * right
      break
    case '/':
      answer = left / right
      break
  }

  return { expression, answer }
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}
