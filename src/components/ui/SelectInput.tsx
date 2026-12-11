import type { SelectHTMLAttributes } from 'react'
import { cn } from '../../utils'

type SelectInputProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string
  options: { label: string; value: string }[]
}

export function SelectInput({ className, id, label, options, ...props }: SelectInputProps) {
  const selectId = id || props.name

  return (
    <label className="block space-y-2 text-sm">
      <span className="font-semibold text-slate-700">{label}</span>
      <select
        className={cn(
          'h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15',
          className,
        )}
        id={selectId}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
