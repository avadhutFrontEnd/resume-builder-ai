import { Link } from 'react-router-dom'

type LegalPlaceholderPageProps = {
  title: string
}

export function LegalPlaceholderPage({ title }: LegalPlaceholderPageProps) {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-16">
      <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        <p className="mt-4 text-slate-600">
          Placeholder page. Replace with your legal copy before production.
        </p>
        <Link
          to="/auth/register"
          className="mt-8 inline-block text-sm font-semibold text-purple-600 hover:text-purple-500"
        >
          ← Back to registration
        </Link>
      </div>
    </div>
  )
}
