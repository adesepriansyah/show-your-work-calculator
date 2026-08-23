import type { ASTNode } from '../types/index.ts'

export function evaluate(node: ASTNode): number {
  switch (node.type) {
    case 'Number':
      return node.value
    case 'Unary':
      return node.operator === '-' ? -evaluate(node.operand) : evaluate(node.operand)
    case 'Binary':
      switch (node.operator) {
        case '+':
          return evaluate(node.left) + evaluate(node.right)
        case '-':
          return evaluate(node.left) - evaluate(node.right)
        case '*':
          return evaluate(node.left) * evaluate(node.right)
        case '/':
          return evaluate(node.left) / evaluate(node.right)
        case '^':
          return Math.pow(evaluate(node.left), evaluate(node.right))
      }
  }
}
