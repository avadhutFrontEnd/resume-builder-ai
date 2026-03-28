import type { ReactNode } from 'react'

type AuthCardProps = {
  children: ReactNode
  className?: string
}

export function AuthCard({ children, className = '' }: AuthCardProps) {
  return (
    <div
      className={`rounded-xl border border-slate-200/80 bg-white p-8 shadow-lg shadow-slate-200/50 sm:p-10 ${className}`}
    >
      {children}
    </div>
  )
}
