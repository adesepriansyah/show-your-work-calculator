import { describe, expect, it } from 'vitest'
import { Parser } from '../src/parser/parser.ts'
import { evaluateWithSteps } from '../src/parser/steps.ts'
import { tokenize } from '../src/parser/tokenizer.ts'

describe('evaluateWithSteps', () => {
  function run(expr: string) {
    return evaluateWithSteps(new Parser(tokenize(expr)).parse())
  }

  it('shows simple addition', () => {
    const { result, steps } = run('1 + 2')
    expect(result).toBe(3)
    expect(steps).toHaveLength(1)
    expect(steps[0].description).toBe('Calculate 1 + 2 = 3')
  })

  it('shows order of operations', () => {
    const { result, steps } = run('2 + 3 * 4')
    expect(result).toBe(14)
    expect(steps[0].description).toBe('Calculate 3 × 4 = 12')
    expect(steps[1].description).toBe('Calculate 2 + 12 = 14')
  })

  it('shows parentheses first', () => {
    const { result, steps } = run('(2 + 3) * 4')
    expect(result).toBe(20)
    expect(steps[0].description).toBe('Calculate 2 + 3 = 5')
    expect(steps[1].description).toBe('Calculate 5 × 4 = 20')
  })

  it('shows unary steps', () => {
    const { result, steps } = run('-5 + 2')
    expect(result).toBe(-3)
    expect(steps[0].description).toBe('Calculate -5 = -5')
    expect(steps[1].description).toBe('Calculate -5 + 2 = -3')
  })

  it('shows exponent steps', () => {
    const { result, steps } = run('2 ^ 3')
    expect(result).toBe(8)
    expect(steps[0].description).toBe('Calculate 2 ^ 3 = 8')
  })
})
