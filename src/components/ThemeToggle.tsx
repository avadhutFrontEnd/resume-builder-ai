import { MoonIcon, SunIcon } from '@heroicons/react/24/outline'
import { useTheme } from '../theme/ThemeProvider'

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

type ThemeToggleProps = {
  className?: string
}

/** Light/dark toggle (Tailwind Plus–style checkbox + thumb; sets explicit theme). */
export function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { resolved, setTheme } = useTheme()
  const isDark = resolved === 'dark'

  return (
    <div
      className={cn(
        'group relative inline-flex w-11 shrink-0 rounded-full bg-gray-200 p-0.5 inset-ring inset-ring-gray-900/5 outline-offset-2 outline-purple-600 transition-colors duration-200 ease-in-out has-[:checked]:bg-purple-600 focus-within:outline-2 focus-within:outline-purple-600 dark:bg-gray-600 dark:has-[:checked]:bg-purple-500',
        className,
      )}
    >
      <span
        className={cn(
          'pointer-events-none flex size-5 items-center justify-center rounded-full bg-white shadow-xs ring-1 ring-gray-900/5 transition-transform duration-200 ease-in-out',
          isDark && 'translate-x-5',
        )}
        aria-hidden
      >
        {isDark ? (
          <MoonIcon className="size-3.5 text-gray-700" />
        ) : (
          <SunIcon className="size-3.5 text-amber-500" />
        )}
      </span>
      <input
        type="checkbox"
        role="switch"
        checked={isDark}
        onChange={(e) => setTheme(e.target.checked ? 'dark' : 'light')}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        className="absolute inset-0 size-full cursor-pointer appearance-none focus:outline-none"
      />
    </div>
  )
}
