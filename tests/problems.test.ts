import { describe, expect, it } from 'vitest'
import { generateProblem } from '../src/game/problems.ts'
import { evaluate } from '../src/parser/evaluator.ts'
import { Parser } from '../src/parser/parser.ts'
import { tokenize } from '../src/parser/tokenizer.ts'

function evaluateExpression(expr: string) {
  return evaluate(new Parser(tokenize(expr)).parse())
}

describe('generateProblem', () => {
  it('creates a problem with an expression and a numeric answer', () => {
    const problem = generateProblem()
    expect(problem.expression).toBeTruthy()
    expect(typeof problem.answer).toBe('number')
  })

  it('answer matches the expression result', () => {
    for (let i = 0; i < 20; i++) {
      const problem = generateProblem()
      expect(evaluateExpression(problem.expression)).toBe(problem.answer)
    }
  })

  it('keeps operands within the max bound', () => {
    const problem = generateProblem({ max: 10 })
    const matches = problem.expression.match(/(\d+(?:\.\d+)?)/g)
    expect(matches).not.toBeNull()
    for (const num of matches!) {
      expect(Number(num)).toBeLessThanOrEqual(10)
      expect(Number(num)).toBeGreaterThanOrEqual(0)
    }
  })

  it('uses only the requested operators', () => {
    for (let i = 0; i < 20; i++) {
      const problem = generateProblem({ operators: ['+'] })
      expect(problem.expression).toContain('+')
      expect(problem.expression).not.toContain('-')
      expect(problem.expression).not.toContain('*')
      expect(problem.expression).not.toContain('/')
    }
  })

  it('division problems produce integer answers', () => {
    for (let i = 0; i < 20; i++) {
      const problem = generateProblem({ operators: ['/'] })
      expect(Number.isInteger(problem.answer)).toBe(true)
    }
  })
})
