import * as React from 'react'

import { cn } from '@/lib/utils'

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
}

export function Switch({ className, label, checked, ...props }: SwitchProps) {
  const id = props.id ?? React.useId()
  const isChecked = Boolean(checked)

  return (
    <label htmlFor={id} className={cn('flex items-center gap-2 text-sm', className)}>
      <span
        className={cn(
          'relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-slate-300 bg-slate-200 transition-colors',
          isChecked && 'bg-indigo-600 border-indigo-600',
        )}
      >
        <input
          id={id}
          type="checkbox"
          className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
          checked={isChecked}
          {...props}
        />
        <span
          className={cn(
            'ml-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform',
            isChecked && 'translate-x-4',
          )}
          aria-hidden="true"
        />
      </span>
      {label ? <span className="select-none text-slate-800">{label}</span> : null}
    </label>
  )
}

