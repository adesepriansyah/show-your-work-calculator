import { useCallback, useEffect, useState } from 'react'
import { Parser, tokenize, evaluateWithSteps } from '../parser/index.ts'
import { formatResult } from '../utils/formatter.ts'
import { generateProblem } from '../game/problems.ts'
import type { Problem } from '../types/index.ts'
import { Display } from './Display.tsx'
import { Keypad } from './Keypad.tsx'
import { StepView } from './StepView.tsx'

type Mode = 'calculator' | 'practice'

export function Calculator() {
  const [mode, setMode] = useState<Mode>('calculator')

  // Calculator state
  const [expression, setExpression] = useState('')
  const [result, setResult] = useState('')
  const [steps, setSteps] = useState<{ description: string; expression: string }[]>([])
  const [error, setError] = useState<string | null>(null)

  // Practice state
  const [problem, setProblem] = useState<Problem | null>(null)
  const [userAnswer, setUserAnswer] = useState('')
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null)
  const [streak, setStreak] = useState(0)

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

  const nextProblem = useCallback(() => {
    setProblem(generateProblem())
    setUserAnswer('')
    setFeedback(null)
  }, [])

  const submitAnswer = useCallback(() => {
    if (!problem || userAnswer === '') return
    const parsed = Number(userAnswer)
    if (Number.isNaN(parsed)) {
      setFeedback('incorrect')
      setStreak(0)
      return
    }
    if (parsed === problem.answer) {
      setFeedback('correct')
      setStreak((s) => s + 1)
    } else {
      setFeedback('incorrect')
      setStreak(0)
    }
  }, [problem, userAnswer])

  const handleCalculatorInput = useCallback(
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

  const handlePracticeInput = useCallback(
    (value: string) => {
      if (value === 'clear') {
        setUserAnswer('')
        setFeedback(null)
        return
      }
      if (value === '=') {
        submitAnswer()
        return
      }
      if (['+', '-', '*', '/', '(', ')', '^'].includes(value)) {
        return
      }
      if (value === '.' && userAnswer.includes('.')) return
      if (value === '-' && userAnswer !== '') return
      setUserAnswer((prev) => prev + value)
    },
    [submitAnswer, userAnswer],
  )

  const handleInput = useCallback(
    (value: string) => {
      if (mode === 'calculator') {
        handleCalculatorInput(value)
      } else {
        handlePracticeInput(value)
      }
    },
    [mode, handleCalculatorInput, handlePracticeInput],
  )

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const key = event.key

      if (mode === 'calculator') {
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
        return
      }

      if (mode === 'practice') {
        if (/^[0-9]$/.test(key)) {
          setUserAnswer((prev) => prev + key)
        } else if (key === '.' && !userAnswer.includes('.')) {
          setUserAnswer((prev) => prev + key)
        } else if (key === '-' && userAnswer === '') {
          setUserAnswer((prev) => prev + key)
        } else if (key === 'Enter') {
          submitAnswer()
        } else if (key === 'Backspace') {
          setUserAnswer((prev) => prev.slice(0, -1))
        } else if (key === 'Escape') {
          setUserAnswer('')
          setFeedback(null)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mode, calculate, expression, submitAnswer, userAnswer])

  const switchMode = useCallback((nextMode: Mode) => {
    setMode(nextMode)
    setExpression('')
    setResult('')
    setSteps([])
    setError(null)
    setUserAnswer('')
    setFeedback(null)
    if (nextMode === 'practice') {
      setProblem(generateProblem())
      setStreak(0)
    }
  }, [])

  const displayExpression = mode === 'practice' && problem
    ? `${problem.expression} = ?`
    : expression
  const displayResult = mode === 'practice' ? userAnswer : result
  const displayError = mode === 'practice' ? null : error

  return (
    <div className="w-full max-w-md mx-auto space-y-4 p-4">
      <div className="flex gap-2 justify-center">
        <button
          type="button"
          onClick={() => switchMode('calculator')}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            mode === 'calculator'
              ? 'bg-indigo-600 text-white'
              : 'bg-white text-slate-600 border border-slate-200'
          }`}
        >
          Calculator
        </button>
        <button
          type="button"
          onClick={() => switchMode('practice')}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            mode === 'practice'
              ? 'bg-indigo-600 text-white'
              : 'bg-white text-slate-600 border border-slate-200'
          }`}
        >
          Practice
        </button>
      </div>

      <Display expression={displayExpression} result={displayResult} error={displayError} />

      {mode === 'practice' && (
        <div className="text-center text-sm">
          {feedback === null && <span className="text-slate-500">Type your answer, then press =</span>}
          {feedback === 'correct' && (
            <span className="text-green-600 font-medium">Correct! Streak: {streak}</span>
          )}
          {feedback === 'incorrect' && (
            <span className="text-red-500 font-medium">
              Incorrect. Answer: {problem?.answer}
            </span>
          )}
        </div>
      )}

      <Keypad onInput={handleInput} />

      {mode === 'practice' && (
        <button
          type="button"
          onClick={nextProblem}
          className="w-full py-2 rounded-lg bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 text-sm font-medium"
        >
          New Problem
        </button>
      )}

      {mode === 'calculator' && <StepView steps={steps} />}
    </div>
  )
}
