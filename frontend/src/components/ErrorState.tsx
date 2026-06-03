import { Alert, Button } from 'antd'

interface ErrorStateProps {
  message: string
  onRetry: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <Alert
      type="error"
      showIcon
      message="Could not load action center"
      description={message}
      action={
        <Button size="small" danger onClick={onRetry}>
          Retry
        </Button>
      }
      className="w-full"
    />
  )
}
