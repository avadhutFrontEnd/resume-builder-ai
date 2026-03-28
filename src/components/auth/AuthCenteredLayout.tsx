import type { ReactNode } from 'react'

import { ThemeToggle } from '../ThemeToggle'
import authSideDefault from '../../assets/vite-featurepanel-1-background.BHnDg8j4.jpg'

type AuthCenteredLayoutProps = {
  title: string
  subtitle?: string
  children: ReactNode
  /**
   * Left-panel image (desktop: left column; mobile: below the form).
   * Defaults to `vite-featurepanel-1-background.BHnDg8j4.jpg` in `src/assets/`.
   */
  sideImageSrc?: string
  /** Use empty string for decorative images (default). */
  sideImageAlt?: string
}

export function AuthCenteredLayout({
  title,
  subtitle,
  children,
  sideImageSrc = authSideDefault,
  sideImageAlt = '',
}: AuthCenteredLayoutProps) {
  return (
    <div className="min-h-full bg-gray-50 lg:min-h-screen dark:bg-gray-950">
      {/*
        DOM: image first (for lg fixed left), then form.
        Mobile: flex order puts form (order-1) above image (order-2).
        lg: image is fixed with inset padding + rounded corners; height calc(100vh - 3rem) so crop stays stable when the form grows.
      */}
      <div className="flex min-h-full flex-col lg:block">
        <div
          className="relative order-2 mx-4 h-44 w-auto shrink-0 overflow-hidden rounded-2xl border border-gray-200/80 shadow-md ring-1 ring-gray-200/70 sm:mx-6 sm:h-56 lg:order-none lg:fixed lg:left-6 lg:top-6 lg:z-0 lg:mx-0 lg:h-[calc(100vh-3rem)] lg:max-h-none lg:w-[calc(50%-1.5rem)] lg:rounded-2xl lg:border-0 lg:shadow-lg lg:ring-1 lg:ring-gray-200/60 dark:shadow-none dark:ring-gray-700/80"
        >
          <img
            src={sideImageSrc}
            alt={sideImageAlt}
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="relative order-1 flex flex-1 flex-col justify-center px-5 py-12 sm:px-8 lg:z-10 lg:order-none lg:ml-[50%] lg:flex lg:min-h-screen lg:w-1/2 lg:max-w-none lg:flex-col lg:justify-center lg:px-10 lg:py-14 xl:px-12">
          <div className="absolute right-4 top-4 sm:right-6 lg:right-8 lg:top-8">
            <ThemeToggle />
          </div>
          <div className="pt-8 sm:mx-auto sm:w-full sm:max-w-md sm:pt-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 448 512"
              className="mx-auto block h-10 w-10 text-purple-600 dark:text-purple-400"
              aria-hidden
            >
              <path
                fill="currentColor"
                d="M448 96c0-35.3-28.7-64-64-64L64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320zM93.8 320.2c-5.5 0-8.7-5.3-6-10.3l49.3-86.7c.1 0 .1-.1 0-.2l-31.4-54c-3-5.6 .2-10.1 6-10.1l46.6 0c5.2 0 9.5 2.9 12.9 8.7l31.9 55.3c-1.3 2.3-18 31.7-50.1 88.2-3.5 6.2-7.7 9.1-12.6 9.1l-46.6 0zm163.5-33.4l0 .2 65.5 119c2.8 5.1 .1 10.1-6 10.1l-46.6 0c-5.5 0-9.7-2.9-12.9-8.7l-66-120.3c1.8-3.2 22.9-40.4 63.3-111.6 11.7-20.7 25.1-44.3 40.1-70.8 3.3-5.8 7.4-8.7 12.5-8.7l46.9 0c5.7-.1 8.8 4.7 6 10L257.3 286.8z"
              />
            </svg>
            <h2 className="mt-6 text-center text-2xl/9 font-bold tracking-tight text-gray-900 dark:text-gray-50">
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">{subtitle}</p>
            ) : null}
          </div>

          <div className="mt-8 sm:mx-auto sm:mt-10 sm:w-full sm:max-w-[480px]">{children}</div>
        </div>
      </div>
    </div>
  )
}

export function AuthFormCard({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-gray-100/90 bg-white px-7 py-10 shadow-md shadow-gray-200/50 sm:px-10 sm:py-12 lg:shadow-lg lg:shadow-gray-300/40 dark:border-gray-700/80 dark:bg-gray-900 dark:shadow-black/30 dark:lg:shadow-black/40">
      {children}
    </div>
  )
}
