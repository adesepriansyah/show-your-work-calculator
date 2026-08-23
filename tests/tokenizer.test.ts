import { describe, expect, it } from 'vitest'
import { tokenize } from '../src/parser/tokenizer.ts'

describe('tokenizer', () => {
  it('tokenizes simple arithmetic', () => {
    const tokens = tokenize('1 + 2')
    expect(tokens.map((t) => t.type)).toEqual([
      'NUMBER',
      'PLUS',
      'NUMBER',
      'EOF',
    ])
    expect(tokens[0].value).toBe('1')
    expect(tokens[2].value).toBe('2')
  })

  it('tokenizes all operators', () => {
    const tokens = tokenize('1 + 2 - 3 * 4 / 5 ^ 6')
    expect(tokens.map((t) => t.type)).toEqual([
      'NUMBER',
      'PLUS',
      'NUMBER',
      'MINUS',
      'NUMBER',
      'MULTIPLY',
      'NUMBER',
      'DIVIDE',
      'NUMBER',
      'POWER',
      'NUMBER',
      'EOF',
    ])
  })

  it('tokenizes parentheses', () => {
    const tokens = tokenize('(2 + 3) * 4')
    expect(tokens.map((t) => t.type)).toEqual([
      'LPAREN',
      'NUMBER',
      'PLUS',
      'NUMBER',
      'RPAREN',
      'MULTIPLY',
      'NUMBER',
      'EOF',
    ])
  })

  it('tokenizes decimals', () => {
    const tokens = tokenize('3.14 + 2.5')
    expect(tokens[0].value).toBe('3.14')
    expect(tokens[2].value).toBe('2.5')
  })

  it('ignores whitespace', () => {
    const tokens = tokenize('  1   +    2  ')
    expect(tokens.map((t) => t.type)).toEqual([
      'NUMBER',
      'PLUS',
      'NUMBER',
      'EOF',
    ])
  })

  it('throws on unknown characters', () => {
    expect(() => tokenize('1 & 2')).toThrow()
  })

  it('throws on two decimal points', () => {
    expect(() => tokenize('1.2.3')).toThrow()
  })
})
