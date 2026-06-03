import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-[var(--accent-bg)] text-[var(--accent)]',
        urgent: 'border-transparent bg-red-500/15 text-red-600 dark:text-red-400',
        overdue: 'border-transparent bg-orange-500/15 text-orange-600 dark:text-orange-400',
        high: 'border-transparent bg-amber-500/15 text-amber-700 dark:text-amber-400',
        medium: 'border-transparent bg-blue-500/15 text-blue-700 dark:text-blue-400',
        low: 'border-transparent bg-gray-500/15 text-gray-600 dark:text-gray-400',
        success: 'border-transparent bg-emerald-500/15 text-emerald-700 dark:text-emerald-400',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
