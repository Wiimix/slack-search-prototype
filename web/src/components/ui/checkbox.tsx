import * as React from 'react'
import { Check } from 'lucide-react'

import { cn } from '@/lib/utils'

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
}

export function Checkbox({ className, label, checked, ...props }: CheckboxProps) {
  const id = props.id ?? React.useId()
  const isChecked = Boolean(checked)

  return (
    <label htmlFor={id} className={cn('flex items-center gap-2 text-sm', className)}>
      <span className="relative inline-flex h-4 w-4 items-center justify-center rounded border border-slate-300 bg-white">
        <input
          id={id}
          type="checkbox"
          className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
          checked={isChecked}
          {...props}
        />
        <Check
          className={cn(
            'h-3 w-3 text-indigo-700 opacity-0 transition-opacity peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500 peer-focus-visible:ring-offset-2',
            isChecked && 'opacity-100',
          )}
          aria-hidden="true"
        />
      </span>
      {label ? <span className="select-none text-slate-800">{label}</span> : null}
    </label>
  )
}

