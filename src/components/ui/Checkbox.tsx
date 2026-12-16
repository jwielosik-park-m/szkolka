import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

interface CheckboxProps extends Omit<ComponentProps<'input'>, 'type'> {
  label: string
}

export function Checkbox({ label, className, ...props }: CheckboxProps) {
  return (
    <label className={cn('inline-flex min-h-9 cursor-pointer items-center gap-2.5 text-sm', className)}>
      <input type="checkbox" className="size-[1.125rem] shrink-0 accent-leaf-600" {...props} />
      {label}
    </label>
  )
}
