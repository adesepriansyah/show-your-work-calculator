const BUTTONS = [
  { label: 'C', value: 'clear', type: 'action' },
  { label: '(', value: '(' },
  { label: ')', value: ')' },
  { label: '^', value: '^' },
  { label: '7', value: '7' },
  { label: '8', value: '8' },
  { label: '9', value: '9' },
  { label: '÷', value: '/' },
  { label: '4', value: '4' },
  { label: '5', value: '5' },
  { label: '6', value: '6' },
  { label: '×', value: '*' },
  { label: '1', value: '1' },
  { label: '2', value: '2' },
  { label: '3', value: '3' },
  { label: '−', value: '-' },
  { label: '0', value: '0' },
  { label: '.', value: '.' },
  { label: '=', value: '=', type: 'action' },
  { label: '+', value: '+' },
]

interface KeypadProps {
  onInput: (value: string) => void
}

export function Keypad({ onInput }: KeypadProps) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {BUTTONS.map((button) => (
        <button
          key={button.value}
          type="button"
          onClick={() => onInput(button.value)}
          className={`
            h-14 rounded-lg text-xl font-medium transition-colors
            ${button.type === 'action'
              ? 'bg-indigo-600 text-white hover:bg-indigo-700'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }
            ${button.value === '=' ? 'col-start-3' : ''}
          `}
        >
          {button.label}
        </button>
      ))}
    </div>
  )
}
