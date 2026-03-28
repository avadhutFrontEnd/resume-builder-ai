import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { EnvelopeOpenIcon } from '@heroicons/react/24/outline'
import { AuthCard } from '../components/auth/AuthCard'
import { AuthShell } from '../components/auth/AuthShell'

function BrandPanel() {
  return (
    <div className="max-w-lg">
      <p className="text-sm font-semibold uppercase tracking-wide text-purple-600">Almost there</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        One more step to secure your resumes.
      </h1>
      <p className="mt-6 text-base text-slate-600">
        We use email verification to protect your account and keep your data in your hands only.
      </p>
    </div>
  )
}

export function VerifyEmailPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const emailFromState = (location.state as { email?: string } | null)?.email ?? ''
  const [cooldown, setCooldown] = useState(0)
  const [resendMsg, setResendMsg] = useState<string | null>(null)

  useEffect(() => {
    if (cooldown <= 0) return
    const t = window.setInterval(() => {
      setCooldown((c) => (c <= 1 ? 0 : c - 1))
    }, 1000)
    return () => window.clearInterval(t)
  }, [cooldown])

  const handleResend = () => {
    if (cooldown > 0) return
    setResendMsg('Verification email sent.')
    setCooldown(30)
  }

  return (
    <AuthShell brandPanel={<BrandPanel />}>
      <AuthCard>
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-purple-50 text-purple-600">
            <EnvelopeOpenIcon className="h-8 w-8" aria-hidden />
          </div>
          <h1 className="mt-6 text-2xl font-bold text-slate-900">Verify your email</h1>
          <p className="mt-3 text-sm text-slate-600">
            We sent a verification link to{' '}
            <span className="font-medium text-slate-900">
              {emailFromState || 'your email address'}
            </span>
            . Click the link in that message to activate your account.
          </p>
        </div>

        <div className="mt-8 space-y-4">
          <button
            type="button"
            onClick={handleResend}
            disabled={cooldown > 0}
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {cooldown > 0 ? `Resend available in ${cooldown}s` : 'Resend verification email'}
          </button>
          {resendMsg ? (
            <p className="text-center text-sm text-emerald-600" role="status">
              {resendMsg}
            </p>
          ) : null}

          <p className="text-center text-sm text-slate-600">
            <button
              type="button"
              className="font-medium text-purple-600 hover:text-purple-500"
              onClick={() => navigate('/auth/register')}
            >
              Change email address
            </button>
          </p>

          <p className="text-center text-sm text-slate-600">
            <Link
              to="/auth/login"
              className="font-semibold text-purple-600 hover:text-purple-500"
            >
              Go to login
            </Link>
          </p>
        </div>
      </AuthCard>
    </AuthShell>
  )
}
