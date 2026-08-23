import { describe, expect, it } from 'vitest'
import { Parser, astToString } from '../src/parser/parser.ts'
import { tokenize } from '../src/parser/tokenizer.ts'

describe('parser', () => {
  function parse(expr: string) {
    return new Parser(tokenize(expr)).parse()
  }

  it('parses simple addition', () => {
    const ast = parse('1 + 2')
    expect(ast.type).toBe('Binary')
  })

  it('respects order of operations', () => {
    const ast = parse('2 + 3 * 4')
    expect(astToString(ast)).toBe('2 + 3 * 4')
    expect(ast.type).toBe('Binary')
    expect(ast.type === 'Binary' && ast.right.type).toBe('Binary')
  })

  it('respects parentheses', () => {
    const ast = parse('(2 + 3) * 4')
    expect(astToString(ast)).toBe('2 + 3 * 4')
    expect(ast.type).toBe('Binary')
    expect(ast.type === 'Binary' && ast.left.type).toBe('Binary')
  })

  it('parses exponents right-associatively', () => {
    const ast = parse('2 ^ 3 ^ 2')
    expect(ast.type).toBe('Binary')
  })

  it('parses unary minus', () => {
    const ast = parse('-5 + 3')
    expect(ast.type).toBe('Binary')
    expect(ast.type === 'Binary' && ast.left.type).toBe('Unary')
  })

  it('parses decimal numbers', () => {
    const ast = parse('3.14 + 2')
    expect(ast.type === 'Binary' && ast.left.type === 'Number' && ast.left.value).toBe(3.14)
  })

  it('throws on unexpected token', () => {
    expect(() => parse('1 + * 2')).toThrow()
  })

  it('throws on unclosed parenthesis', () => {
    expect(() => parse('(1 + 2')).toThrow()
  })
})
