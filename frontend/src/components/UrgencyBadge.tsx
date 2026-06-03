import { Tag } from 'antd'
import type { UrgencyLevel } from '@/types/actionCenter'
import { Badge } from '@/components/ui/badge'

const config: Record<UrgencyLevel, { label: string; color: string; variant: 'urgent' | 'high' | 'medium' | 'low' }> = {
  critical: { label: 'Critical', color: 'red', variant: 'urgent' },
  high: { label: 'High', color: 'orange', variant: 'high' },
  medium: { label: 'Medium', color: 'blue', variant: 'medium' },
  low: { label: 'Low', color: 'default', variant: 'low' },
}

export function UrgencyBadge({ level }: { level: UrgencyLevel }) {
  const c = config[level]
  return (
    <div className="flex items-center gap-2">
      <Badge variant={c.variant}>{c.label} urgency</Badge>
      <Tag color={c.color}>{level.toUpperCase()}</Tag>
    </div>
  )
}
