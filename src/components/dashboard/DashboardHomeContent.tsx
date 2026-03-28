import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid'
import { ArrowTrendingUpIcon, DocumentPlusIcon } from '@heroicons/react/24/outline'

const stats = [
  { name: 'Total resumes', value: '12', change: '+2 this week', trend: 'up' as const },
  { name: 'Drafts', value: '3', change: 'In progress', trend: 'neutral' as const },
  { name: 'Last updated', value: 'Today', change: 'Software CV', trend: 'neutral' as const },
]

const recentResumes = [
  {
    id: '1',
    name: 'Software Engineer — Acme',
    status: 'Published',
    updated: '2 hours ago',
  },
  {
    id: '2',
    name: 'Product Manager CV',
    status: 'Draft',
    updated: 'Yesterday',
  },
  {
    id: '3',
    name: 'Designer portfolio resume',
    status: 'Draft',
    updated: '3 days ago',
  },
]

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((item) => (
          <div
            key={item.name}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
          >
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{item.name}</p>
            <p className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-semibold tabular-nums text-gray-900 dark:text-gray-50">
                {item.value}
              </span>
              {item.trend === 'up' ? (
                <ArrowTrendingUpIcon className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden />
              ) : null}
            </p>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{item.change}</p>
          </div>
        ))}
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-50">Recent resumes</h2>
          <button
            type="button"
            className="text-sm font-semibold text-purple-600 hover:text-purple-500 dark:text-purple-400 dark:hover:text-purple-300"
          >
            View all
          </button>
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
            <thead className="bg-gray-50 dark:bg-gray-800/50">
              <tr>
                <th
                  scope="col"
                  className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6 dark:text-gray-100"
                >
                  Name
                </th>
                <th
                  scope="col"
                  className="hidden px-3 py-3.5 text-left text-sm font-semibold text-gray-900 sm:table-cell dark:text-gray-100"
                >
                  Status
                </th>
                <th
                  scope="col"
                  className="hidden px-3 py-3.5 text-left text-sm font-semibold text-gray-900 md:table-cell dark:text-gray-100"
                >
                  Last updated
                </th>
                <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {recentResumes.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50/80 dark:hover:bg-gray-800/40">
                  <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 dark:text-gray-100">
                    {row.name}
                  </td>
                  <td className="hidden whitespace-nowrap px-3 py-4 text-sm sm:table-cell">
                    <span
                      className={cn(
                        'inline-flex rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
                        row.status === 'Published'
                          ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/30'
                          : 'bg-amber-50 text-amber-800 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/25',
                      )}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="hidden whitespace-nowrap px-3 py-4 text-sm text-gray-500 md:table-cell dark:text-gray-400">
                    {row.updated}
                  </td>
                  <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm sm:pr-6">
                    <button
                      type="button"
                      className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                    >
                      <span className="sr-only">Open menu</span>
                      <EllipsisHorizontalIcon className="size-5" aria-hidden />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-xl border border-dashed border-gray-300 bg-gray-50/50 p-6 dark:border-gray-700 dark:bg-gray-900/40">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Builder & preview</h3>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Coming next: structured sections (Experience, Education), tabs, and a print-ready preview panel for PDF export.
        </p>
      </section>
    </div>
  )
}
