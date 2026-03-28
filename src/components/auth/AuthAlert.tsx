import { ExclamationTriangleIcon, InformationCircleIcon } from '@heroicons/react/24/outline'
import type { ReactNode } from 'react'

type AuthAlertProps = {
  variant?: 'error' | 'info' | 'success'
  title?: string
  children: ReactNode
}

export function AuthAlert({ variant = 'error', title, children }: AuthAlertProps) {
  const styles =
    variant === 'error'
      ? 'border-red-200 bg-red-50 text-red-900 dark:border-red-800/80 dark:bg-red-950/50 dark:text-red-100'
      : variant === 'success'
        ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800/80 dark:bg-emerald-950/50 dark:text-emerald-100'
        : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200'

  const Icon = variant === 'error' ? ExclamationTriangleIcon : InformationCircleIcon

  return (
    <div
      role="alert"
      className={`flex gap-3 rounded-lg border px-4 py-3 text-sm ${styles}`}
    >
      <Icon className="h-5 w-5 shrink-0 opacity-90" aria-hidden />
      <div className="min-w-0">
        {title ? <p className="font-semibold">{title}</p> : null}
        <div className={title ? 'mt-0.5' : ''}>{children}</div>
      </div>
    </div>
  )
}
