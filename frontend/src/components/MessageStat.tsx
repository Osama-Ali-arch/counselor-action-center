import { AlertCircle, CheckSquare, Clock, Zap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface MessageStatProps {
  unreadCount: number
  openTasks: number
  overdueCount: number
  urgentCount: number
}

interface StatItem {
  title: string
  value: number
  icon: LucideIcon
  iconClass: string
  valueClass?: string
}

export function MessageStat({
  unreadCount,
  openTasks,
  overdueCount,
  urgentCount,
}: MessageStatProps) {
  const stats: StatItem[] = [
    {
      title: 'Unread messages',
      value: unreadCount,
      icon: AlertCircle,
      iconClass: 'text-red-500',
      valueClass: unreadCount > 0 ? 'text-red-500' : undefined,
    },
    {
      title: 'Open tasks',
      value: openTasks,
      icon: CheckSquare,
      iconClass: 'text-[var(--accent)]',
    },
    {
      title: 'Overdue',
      value: overdueCount,
      icon: Clock,
      iconClass: 'text-orange-500',
    },
    {
      title: 'Urgent open',
      value: urgentCount,
      icon: Zap,
      iconClass: 'text-amber-500',
      valueClass: 'text-amber-500',
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-x-2 gap-y-4 sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.title} className="flex min-w-0 flex-col items-center text-center">
          <p className="flex min-h-10 items-end justify-center text-xs leading-tight text-[var(--text)]">
            {stat.title}
          </p>
          <p
            className={`mt-1 flex items-center justify-center gap-1 text-2xl font-semibold tabular-nums text-[var(--text-h)] ${stat.valueClass ?? ''}`}
          >
            <stat.icon className={`h-4 w-4 shrink-0 ${stat.iconClass}`} />
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  )
}
