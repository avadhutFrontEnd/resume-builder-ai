import { DocumentPlusIcon } from '@heroicons/react/24/outline'

export function DashboardHomeContent() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-gray-200 pb-8 dark:border-gray-800 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-50">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Manage resumes, pick templates, and jump back into the builder — aligned with our Tailwind Plus–based app shell.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-purple-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600 dark:bg-purple-500 dark:hover:bg-purple-400"
        >
          <DocumentPlusIcon className="size-5" aria-hidden />
          New resume
        </button>
      </div>

      <section className="rounded-xl border border-dashed border-gray-300 bg-gray-50/50 p-6 dark:border-gray-700 dark:bg-gray-900/40">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Builder & preview</h3>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Coming next: structured sections (Experience, Education), tabs, and a print-ready preview panel for PDF export.
        </p>
      </section>
    </div>
  )
}
