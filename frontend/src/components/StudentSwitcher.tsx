import { Segmented } from 'antd'
import { STUDENT_OPTIONS } from '@/types/actionCenter'

interface StudentSwitcherProps {
  value: string
  onChange: (id: string) => void
}

export function StudentSwitcher({ value, onChange }: StudentSwitcherProps) {
  const options = STUDENT_OPTIONS.map((s) => ({
    label: (
      <span className="px-1 text-xs sm:text-sm">
        {s.label}
        <span className="ml-1 opacity-60">G{s.grade}</span>
      </span>
    ),
    value: s.id,
  }))

  return (
    <Segmented
      className="w-full [&_.ant-segmented-item]:flex-1"
      options={options}
      value={value}
      onChange={(v) => onChange(v as string)}
      block
    />
  )
}
