import { describe, expect, it } from 'vitest'
import { evaluate } from '../src/parser/evaluator.ts'
import { Parser } from '../src/parser/parser.ts'
import { tokenize } from '../src/parser/tokenizer.ts'

describe('evaluator', () => {
  function calc(expr: string) {
    return evaluate(new Parser(tokenize(expr)).parse())
  }

  it('evaluates addition', () => {
    expect(calc('1 + 2')).toBe(3)
  })

  it('evaluates order of operations', () => {
    expect(calc('2 + 3 * 4')).toBe(14)
    expect(calc('10 - 2 * 3')).toBe(4)
  })

  it('evaluates parentheses', () => {
    expect(calc('(2 + 3) * 4')).toBe(20)
  })

  it('evaluates exponents', () => {
    expect(calc('2 ^ 3')).toBe(8)
    expect(calc('2 ^ 3 ^ 2')).toBe(512)
  })

  it('evaluates division', () => {
    expect(calc('10 / 2')).toBe(5)
  })

  it('evaluates unary minus', () => {
    expect(calc('-5 + 2')).toBe(-3)
    expect(calc('3 * -2')).toBe(-6)
  })

  it('evaluates decimals', () => {
    expect(calc('0.1 + 0.2')).toBeCloseTo(0.3)
  })
})
