import type { Token, TokenType } from '../types/index.ts'

export function tokenize(input: string): Token[] {
  const tokens: Token[] = []
  let i = 0

  while (i < input.length) {
    const char = input[i]

    if (/\s/.test(char)) {
      i++
      continue
    }

    if (/\d/.test(char) || char === '.') {
      const start = i
      let hasDot = char === '.'
      i++
      while (i < input.length && (/\d/.test(input[i]) || input[i] === '.')) {
        if (input[i] === '.') {
          if (hasDot) {
            throw new Error(`Unexpected second decimal point at position ${i}`)
          }
          hasDot = true
        }
        i++
      }
      tokens.push({ type: 'NUMBER', value: input.slice(start, i) })
      continue
    }

    const opMap: Record<string, TokenType> = {
      '+': 'PLUS',
      '-': 'MINUS',
      '*': 'MULTIPLY',
      '/': 'DIVIDE',
      '^': 'POWER',
      '(': 'LPAREN',
      ')': 'RPAREN',
    }

    if (char in opMap) {
      tokens.push({ type: opMap[char], value: char })
      i++
      continue
    }

    throw new Error(`Unexpected character '${char}' at position ${i}`)
  }

  tokens.push({ type: 'EOF', value: '' })
  return tokens
}
