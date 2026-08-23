import { useCallback, useEffect, useState } from 'react'
import { Parser, tokenize, evaluateWithSteps } from '../parser/index.ts'
import { formatResult } from '../utils/formatter.ts'
import { Display } from './Display.tsx'
import { Keypad } from './Keypad.tsx'
import { StepView } from './StepView.tsx'

export function Calculator() {
  const [expression, setExpression] = useState('')
  const [result, setResult] = useState('')
  const [steps, setSteps] = useState<{ description: string; expression: string }[]>([])
  const [error, setError] = useState<string | null>(null)

  const calculate = useCallback((expr: string) => {
    if (!expr.trim()) {
      setResult('')
      setSteps([])
      setError(null)
      return
    }
    try {
      const tokens = tokenize(expr)
      const ast = new Parser(tokens).parse()
      const { result: value, steps: stepList } = evaluateWithSteps(ast)
      setResult(formatResult(value))
      setSteps(stepList)
      setError(null)
    } catch (err) {
      setResult('')
      setSteps([])
      setError(err instanceof Error ? err.message : 'Invalid expression')
    }
  }, [])

  const handleInput = useCallback(
    (value: string) => {
      if (value === 'clear') {
        setExpression('')
        setResult('')
        setSteps([])
        setError(null)
        return
      }

      if (value === '=') {
        calculate(expression)
        return
      }

      setExpression((prev) => prev + value)
      setError(null)
    },
    [calculate, expression],
  )

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const key = event.key
      if (/^[0-9+\-*/().^]$/.test(key)) {
        setExpression((prev) => prev + key)
        setError(null)
      } else if (key === 'Enter') {
        calculate(expression)
      } else if (key === 'Backspace') {
        setExpression((prev) => prev.slice(0, -1))
      } else if (key === 'Escape') {
        setExpression('')
        setResult('')
        setSteps([])
        setError(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [calculate, expression])

  return (
    <div className="w-full max-w-md mx-auto space-y-4 p-4">
      <Display expression={expression} result={result} error={error} />
      <Keypad onInput={handleInput} />
      <StepView steps={steps} />
    </div>
  )
}
