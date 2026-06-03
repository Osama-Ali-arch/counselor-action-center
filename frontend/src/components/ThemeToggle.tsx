import { Moon } from 'lucide-react'
import { Switch } from '@/components/ui/switch'
import { useTheme } from '@/context/ThemeContext'
import { cn } from '@/lib/utils'

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <div className="flex items-center gap-2">
      <Switch checked={isDark} onCheckedChange={toggleTheme} aria-label="Toggle dark mode" />
      <Moon
        className={cn(
          'h-4 w-4 transition-colors',
          isDark ? 'fill-[var(--accent)] text-[var(--accent)]' : 'text-[var(--text)]',
        )}
        aria-hidden
      />
    </div>
  )
}
