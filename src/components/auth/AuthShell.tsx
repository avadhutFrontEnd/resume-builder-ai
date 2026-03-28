import type { ReactNode } from 'react'

type AuthShellProps = {
  /** Left column on desktop: value proposition / branding */
  brandPanel: ReactNode
  /** Right column on desktop; first on mobile */
  children: ReactNode
}

export function AuthShell({ brandPanel, children }: AuthShellProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col lg:flex-row">
        <div className="order-2 flex flex-1 flex-col justify-center px-6 py-12 sm:px-10 lg:order-1 lg:max-w-xl lg:px-12 lg:py-16 xl:max-w-none xl:px-16">
          {brandPanel}
        </div>
        <div className="order-1 flex flex-1 items-center justify-center px-4 py-10 sm:px-8 lg:order-2 lg:px-10 lg:py-16">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>
    </div>
  )
}
