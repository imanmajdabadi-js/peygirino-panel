import type { InputHTMLAttributes } from 'react'
import { cn } from '../../utils'

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  error?: string
  label: string
}

export function TextInput({ className, error, id, label, ...props }: TextInputProps) {
  const inputId = id || props.name

  return (
    <label className="block space-y-2 text-sm">
      <span className="font-semibold text-slate-700">{label}</span>
      <input
        aria-invalid={Boolean(error)}
        className={cn(
          'h-11 w-full rounded-xl border bg-white px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4',
          error
            ? 'border-rose-400 focus:ring-rose-500/15'
            : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/15',
          className,
        )}
        id={inputId}
        {...props}
      />
      {error ? <span className="block text-xs font-medium text-rose-600">{error}</span> : null}
    </label>
  )
}
