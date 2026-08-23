import type { ASTNode, Token } from '../types/index.ts'

export class Parser {
  private tokens: Token[]
  private pos = 0

  constructor(tokens: Token[]) {
    this.tokens = tokens
  }

  parse(): ASTNode {
    const node = this.parseExpression()
    if (this.current().type !== 'EOF') {
      throw new Error(`Unexpected token '${this.current().value}'`)
    }
    return node
  }

  private current(): Token {
    return this.tokens[this.pos]
  }

  private advance(): Token {
    return this.tokens[this.pos++]
  }

  private expect(type: string): Token {
    const token = this.current()
    if (token.type !== type) {
      throw new Error(`Expected ${type} but got ${token.type}`)
    }
    return this.advance()
  }

  private parseExpression(): ASTNode {
    let left = this.parseTerm()
    while (this.current().type === 'PLUS' || this.current().type === 'MINUS') {
      const operator = this.advance().value as '+' | '-'
      const right = this.parseTerm()
      left = { type: 'Binary', operator, left, right }
    }
    return left
  }

  private parseTerm(): ASTNode {
    let left = this.parseFactor()
    while (
      this.current().type === 'MULTIPLY' || this.current().type === 'DIVIDE'
    ) {
      const operator = this.advance().value as '*' | '/'
      const right = this.parseFactor()
      left = { type: 'Binary', operator, left, right }
    }
    return left
  }

  private parseFactor(): ASTNode {
    const left = this.parseUnary()
    if (this.current().type === 'POWER') {
      const operator = this.advance().value as '^'
      const right = this.parseFactor()
      return { type: 'Binary', operator, left, right }
    }
    return left
  }

  private parseUnary(): ASTNode {
    if (this.current().type === 'PLUS' || this.current().type === 'MINUS') {
      const operator = this.advance().value as '+' | '-'
      const operand = this.parseUnary()
      return { type: 'Unary', operator, operand }
    }
    return this.parsePrimary()
  }

  private parsePrimary(): ASTNode {
    const token = this.current()
    if (token.type === 'NUMBER') {
      this.advance()
      return { type: 'Number', value: parseFloat(token.value) }
    }
    if (token.type === 'LPAREN') {
      this.advance()
      const node = this.parseExpression()
      this.expect('RPAREN')
      return node
    }
    throw new Error(`Unexpected token '${token.value}'`)
  }
}

export function astToString(node: ASTNode): string {
  switch (node.type) {
    case 'Number':
      return formatNumber(node.value)
    case 'Unary':
      return `${node.operator}${astToString(node.operand)}`
    case 'Binary':
      return `${astToString(node.left)} ${node.operator} ${astToString(node.right)}`
  }
}

function formatNumber(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toString()
}
