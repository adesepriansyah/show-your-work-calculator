interface DisplayProps {
  expression: string
  result: string
  error: string | null
}

export function Display({ expression, result, error }: DisplayProps) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 text-right space-y-2 min-h-[120px] flex flex-col justify-end">
      <div className="text-slate-500 text-lg truncate" aria-live="polite">
        {expression || '0'}
      </div>
      {error ? (
        <div className="text-red-500 text-lg font-medium" aria-live="assertive">
          {error}
        </div>
      ) : (
        <div className="text-4xl font-semibold text-slate-800 truncate" aria-live="polite">
          {result || '0'}
        </div>
      )}
    </div>
  )
}
