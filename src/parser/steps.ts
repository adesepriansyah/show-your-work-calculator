import type { ASTNode, Step } from '../types/index.ts'
import { evaluate } from './evaluator.ts'
import { astToString } from './parser.ts'

export interface StepResult {
  result: number
  steps: Step[]
}

export function evaluateWithSteps(node: ASTNode): StepResult {
  const steps: Step[] = []

  function reduce(n: ASTNode): ASTNode {
    switch (n.type) {
      case 'Number':
        return n

      case 'Unary': {
        const operand = reduce(n.operand)
        if (operand.type === 'Number') {
          const value = n.operator === '-' ? -operand.value : operand.value
          const expression = astToString({ type: 'Number', value })
          steps.push({
            description: `Calculate ${n.operator}${operand.value} = ${expression}`,
            expression,
          })
          return { type: 'Number', value }
        }
        return { type: 'Unary', operator: n.operator, operand }
      }

      case 'Binary': {
        const left = reduce(n.left)
        const right = reduce(n.right)

        if (left.type === 'Number' && right.type === 'Number') {
          const simplified: ASTNode = {
            type: 'Binary',
            operator: n.operator,
            left,
            right,
          }
          const value = evaluate(simplified)
          const expression = astToString({ type: 'Number', value })
          const operatorSymbol = operatorLabel(n.operator)
          steps.push({
            description: `Calculate ${left.value} ${operatorSymbol} ${right.value} = ${expression}`,
            expression,
          })
          return { type: 'Number', value }
        }

        return { type: 'Binary', operator: n.operator, left, right }
      }
    }
  }

  const finalNode = reduce(node)
  return {
    result: finalNode.type === 'Number' ? finalNode.value : evaluate(finalNode),
    steps,
  }
}

function operatorLabel(op: string): string {
  switch (op) {
    case '*':
      return '×'
    case '/':
      return '÷'
    case '^':
      return '^'
    default:
      return op
  }
}
