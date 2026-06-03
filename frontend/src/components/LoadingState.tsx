import { Spin } from 'antd'
import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

export function LoadingState() {
  return (
    <div className="flex w-full flex-col items-center gap-6 py-8">
      <Spin size="large" tip="Loading action center..." />
      <div className="grid w-full gap-4 md:grid-cols-3">
        <Card className="md:col-span-1">
          <CardHeader>
            <Skeleton className="h-14 w-14 rounded-full" />
            <Skeleton className="mt-4 h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-20 w-full" />
          </CardContent>
        </Card>
        <div className="flex flex-col gap-3 md:col-span-2">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  )
}
