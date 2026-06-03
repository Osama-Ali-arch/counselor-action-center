import { Tag } from 'antd'
import { Mail, GraduationCap } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { UrgencyBadge } from '@/components/UrgencyBadge'
import type { Student, UrgencyLevel } from '@/types/actionCenter'

function initials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

interface StudentProfileProps {
  student: Student
  urgencyLevel: UrgencyLevel
}

export function StudentProfile({ student, urgencyLevel }: StudentProfileProps) {
  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-start gap-4 pb-4">
        <Avatar>
          <AvatarFallback>{initials(student.name)}</AvatarFallback>
        </Avatar>
        <div className="flex-1 text-left">
          <CardTitle className="text-left text-2xl">{student.name}</CardTitle>
          <CardDescription className="mt-1 flex items-center gap-1">
            <Mail className="h-3.5 w-3.5" />
            {student.email}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 text-left">
        <div className="flex flex-wrap gap-2">
          <Tag color="purple">
            <span className="inline-flex items-center gap-1">
              <GraduationCap className="h-3 w-3" />
              Grade {student.grade}
            </span>
          </Tag>
          <Tag color="geekblue">GPA {student.gpa.toFixed(1)}</Tag>
          <Tag color={student.enrollmentStatus === 'at_risk' ? 'red' : 'green'}>
            {student.enrollmentStatus === 'at_risk' ? 'At Risk' : 'Active'}
          </Tag>
        </div>
        <UrgencyBadge level={urgencyLevel} />
      </CardContent>
    </Card>
  )
}
