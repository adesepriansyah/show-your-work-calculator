export type TokenType =
  | 'NUMBER'
  | 'PLUS'
  | 'MINUS'
  | 'MULTIPLY'
  | 'DIVIDE'
  | 'POWER'
  | 'LPAREN'
  | 'RPAREN'
  | 'EOF'

export interface Token {
  type: TokenType
  value: string
}

export interface NumberNode {
  type: 'Number'
  value: number
}

export interface BinaryNode {
  type: 'Binary'
  operator: '+' | '-' | '*' | '/' | '^'
  left: ASTNode
  right: ASTNode
}

export interface UnaryNode {
  type: 'Unary'
  operator: '+' | '-'
  operand: ASTNode
}

export type ASTNode = NumberNode | BinaryNode | UnaryNode

export interface Step {
  description: string
  expression: string
}

export interface EvaluationResult {
  result: number
  steps: Step[]
}

export interface Problem {
  expression: string
  answer: number
}

