import { useId, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline'
import { AuthAlert } from '../components/auth/AuthAlert'
import { AuthCenteredLayout, AuthFormCard } from '../components/auth/AuthCenteredLayout'
import { AuthOAuthGoogleGithub } from '../components/auth/AuthOAuthGoogleGithub'

const inputBase =
  'block w-full rounded-lg bg-white px-3 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 transition-[box-shadow] focus:outline-2 focus:-outline-offset-2 focus:outline-purple-600 sm:text-sm/6 dark:bg-gray-800 dark:text-gray-100 dark:outline-gray-600 dark:placeholder:text-gray-500 dark:focus:outline-purple-500'

async function mockLogin() {
  await new Promise((r) => setTimeout(r, 1200))
}

export function LoginPage() {
  const navigate = useNavigate()
  const emailId = useId()
  const passwordId = useId()
  const rememberId = useId()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState<string | null>(null)

  const trimmedEmail = email.trim()
  const canSubmit = trimmedEmail.length > 0 && password.length > 0

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return
    setApiError(null)
    setLoading(true)
    try {
      await mockLogin()
      const lower = trimmedEmail.toLowerCase()
      if (lower === 'notfound@example.com') {
        setApiError('Email not found')
        return
      }
      if (lower === 'wrong@example.com') {
        setApiError('Password incorrect')
        return
      }
      navigate('/dashboard', { replace: true })
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthCenteredLayout
      title="Sign in to your account"
      subtitle="Access your saved resumes"
    >
      <AuthFormCard>
        {apiError ? (
          <div className="mb-6">
            <AuthAlert variant="error">{apiError}</AuthAlert>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div>
            <label htmlFor={emailId} className="block text-sm/6 font-medium text-gray-900 dark:text-gray-200">
              Email address
            </label>
            <div className="mt-2">
              <input
                id={emailId}
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                className={inputBase}
              />
            </div>
          </div>

          <div>
            <label htmlFor={passwordId} className="block text-sm/6 font-medium text-gray-900 dark:text-gray-200">
              Password
            </label>
            <div className="relative mt-2">
              <input
                id={passwordId}
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                className={`${inputBase} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute inset-y-0 right-0 flex items-center pr-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <EyeSlashIcon className="h-5 w-5" aria-hidden />
                ) : (
                  <EyeIcon className="h-5 w-5" aria-hidden />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <input
                id={rememberId}
                name="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={loading}
                className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-600 dark:border-gray-600 dark:bg-gray-800"
              />
              <label htmlFor={rememberId} className="block text-sm/6 text-gray-900 dark:text-gray-200">
                Keep me signed in for 7 days
              </label>
            </div>

            <div className="text-sm/6 shrink-0">
              <Link
                to="/auth/forgot-password"
                className="font-semibold text-purple-600 hover:text-purple-500 dark:text-purple-400 dark:hover:text-purple-300"
              >
                Forgot password?
              </Link>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={!canSubmit || loading}
              className="flex w-full justify-center rounded-lg bg-purple-600 px-4 py-2.5 text-sm/6 font-semibold text-white shadow-sm hover:bg-purple-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-purple-500 dark:hover:bg-purple-400"
            >
              {loading ? (
                <span className="inline-flex items-center gap-2">
                  <svg
                    className="h-5 w-5 animate-spin text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    aria-hidden
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Signing in…
                </span>
              ) : (
                'Sign in'
              )}
            </button>
          </div>
        </form>

        <AuthOAuthGoogleGithub disabled />
      </AuthFormCard>

      <p className="mt-10 pb-2 text-center text-sm/6 text-gray-500 dark:text-gray-400">
        Don&apos;t have an account?{' '}
        <Link
          to="/auth/register"
          className="font-semibold text-purple-600 hover:text-purple-500 dark:text-purple-400 dark:hover:text-purple-300"
        >
          Create one
        </Link>
      </p>
    </AuthCenteredLayout>
  )
}
