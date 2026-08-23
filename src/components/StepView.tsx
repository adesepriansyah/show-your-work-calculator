import type { Step } from '../types/index.ts'

interface StepViewProps {
  steps: Step[]
}

export function StepView({ steps }: StepViewProps) {
  if (steps.length === 0) {
    return (
      <div className="text-slate-400 text-sm italic">
        Enter an expression and press = to see the steps.
      </div>
    )
  }

  return (
    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
      <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-wide mb-3">
        Show your work
      </h2>
      <ol className="space-y-2 text-sm text-slate-700 list-decimal list-inside">
        {steps.map((step, index) => (
          <li key={index}>{step.description}</li>
        ))}
      </ol>
    </div>
  )
}
