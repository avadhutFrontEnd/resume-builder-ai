import { useId, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthAlert } from '../components/auth/AuthAlert'
import { AuthCenteredLayout, AuthFormCard } from '../components/auth/AuthCenteredLayout'
import { AuthOAuthGoogleGithub } from '../components/auth/AuthOAuthGoogleGithub'
import { PasswordStrengthChecklist } from '../components/auth/PasswordStrengthChecklist'
import { isValidEmail, passwordMeetsPolicy } from '../lib/password'

const inputBase =
  'block w-full rounded-lg bg-white px-3 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 transition-[box-shadow] focus:outline-2 focus:-outline-offset-2 focus:outline-purple-600 sm:text-sm/6 dark:bg-gray-800 dark:text-gray-100 dark:outline-gray-600 dark:placeholder:text-gray-500 dark:focus:outline-purple-500'
const inputOk = 'outline-gray-300 dark:outline-gray-600'
const inputErr = 'outline-red-500 focus:outline-red-600 dark:outline-red-400 dark:focus:outline-red-400'

type FieldErrors = {
  fullName?: string
  email?: string
  password?: string
}

/** Static mock: `exists@example.com` → email exists; `weak@example.com` → weak password (server). */
async function mockRegister(payload: {
  email: string
  password: string
  fullName: string
}): Promise<void> {
  await new Promise((r) => setTimeout(r, 1600))
  const e = payload.email.trim().toLowerCase()
  if (e === 'exists@example.com') {
    throw new Error('EMAIL_EXISTS')
  }
  if (e === 'weak@example.com') {
    throw new Error('WEAK_PASSWORD')
  }
}

export function RegisterPage() {
  const navigate = useNavigate()
  const baseId = useId()
  const fullNameId = `${baseId}-fullName`
  const emailId = `${baseId}-email`
  const passwordId = `${baseId}-password`
  const confirmId = `${baseId}-confirm`
  const termsId = `${baseId}-terms`
  const checklistId = `${baseId}-checklist`

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [termsAccepted, setTermsAccepted] = useState(false)

  const [touched, setTouched] = useState({
    fullName: false,
    email: false,
    password: false,
    confirmPassword: false,
  })

  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState<string | null>(null)

  const passwordOk = passwordMeetsPolicy(password)
  const emailOk = isValidEmail(email)
  const nameOk = fullName.trim().length > 0

  const showConfirmMismatch =
    confirmPassword.length > 0 && confirmPassword !== password

  const fieldErrors: FieldErrors = {}
  if ((touched.fullName || submitAttempted) && !nameOk) {
    fieldErrors.fullName = 'Enter your full name'
  }
  if (touched.email || submitAttempted) {
    if (!email.trim()) fieldErrors.email = 'Email is required'
    else if (!emailOk) fieldErrors.email = 'Enter a valid email address'
  }
  if ((touched.password || submitAttempted) && !passwordOk) {
    fieldErrors.password = 'Password does not meet requirements'
  }

  const formValid =
    nameOk &&
    emailOk &&
    email.trim().length > 0 &&
    passwordOk &&
    confirmPassword === password &&
    confirmPassword.length > 0 &&
    termsAccepted

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitAttempted(true)
    setApiError(null)

    if (!formValid) return

    setLoading(true)
    try {
      await mockRegister({ email, password, fullName })
      navigate('/auth/verify-email', {
        state: { email: email.trim() },
        replace: true,
      })
    } catch (err) {
      const code = err instanceof Error ? err.message : ''
      if (code === 'EMAIL_EXISTS') {
        setApiError('Email already exists')
      } else if (code === 'WEAK_PASSWORD') {
        setApiError('Password too weak')
      } else {
        setApiError('Something went wrong. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthCenteredLayout
      title="Create your account"
      subtitle="Start building ATS-friendly resumes in minutes"
    >
      <AuthFormCard>
        {apiError ? (
          <div className="mb-6">
            <AuthAlert variant="error">{apiError}</AuthAlert>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div>
            <label htmlFor={fullNameId} className="block text-sm/6 font-medium text-gray-900 dark:text-gray-200">
              Full name
            </label>
            <div className="mt-2">
              <input
                id={fullNameId}
                name="fullName"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, fullName: true }))}
                disabled={loading}
                aria-invalid={Boolean(fieldErrors.fullName)}
                aria-describedby={fieldErrors.fullName ? `${fullNameId}-error` : undefined}
                className={`${inputBase} ${fieldErrors.fullName ? inputErr : inputOk}`}
              />
            </div>
            {fieldErrors.fullName ? (
              <p id={`${fullNameId}-error`} className="mt-2 text-sm text-red-600" role="alert">
                {fieldErrors.fullName}
              </p>
            ) : null}
          </div>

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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                disabled={loading}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? `${emailId}-error` : undefined}
                className={`${inputBase} ${fieldErrors.email ? inputErr : inputOk}`}
              />
            </div>
            {fieldErrors.email ? (
              <p id={`${emailId}-error`} className="mt-2 text-sm text-red-600" role="alert">
                {fieldErrors.email}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor={passwordId} className="block text-sm/6 font-medium text-gray-900 dark:text-gray-200">
              Password
            </label>
            <div className="mt-2">
              <input
                id={passwordId}
                name="password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                disabled={loading}
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={
                  fieldErrors.password ? `${checklistId} ${passwordId}-error` : checklistId
                }
                className={`${inputBase} ${fieldErrors.password ? inputErr : inputOk}`}
              />
            </div>
            <PasswordStrengthChecklist password={password} id={checklistId} />
            {fieldErrors.password ? (
              <p id={`${passwordId}-error`} className="mt-2 text-sm text-red-600" role="alert">
                {fieldErrors.password}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor={confirmId} className="block text-sm/6 font-medium text-gray-900 dark:text-gray-200">
              Confirm password
            </label>
            <div className="mt-2">
              <input
                id={confirmId}
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, confirmPassword: true }))}
                disabled={loading}
                aria-invalid={showConfirmMismatch}
                aria-describedby={showConfirmMismatch ? `${confirmId}-error` : undefined}
                className={`${inputBase} ${showConfirmMismatch ? inputErr : inputOk}`}
              />
            </div>
            {showConfirmMismatch ? (
              <p id={`${confirmId}-error`} className="mt-2 text-sm text-red-600" role="alert">
                Passwords do not match
              </p>
            ) : null}
          </div>

          <div className="flex items-start gap-3">
            <input
              id={termsId}
              name="terms"
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              disabled={loading}
              className="mt-1 h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-600 dark:border-gray-600 dark:bg-gray-800"
            />
            <label htmlFor={termsId} className="text-sm text-gray-600 dark:text-gray-400">
              I agree to the{' '}
              <Link to="/terms" className="font-semibold text-purple-600 hover:text-purple-500 dark:text-purple-400 dark:hover:text-purple-300">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link to="/privacy" className="font-semibold text-purple-600 hover:text-purple-500 dark:text-purple-400 dark:hover:text-purple-300">
                Privacy Policy
              </Link>
            </label>
          </div>

          <div>
            <button
              type="submit"
              disabled={!formValid || loading}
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
                  Creating account...
                </span>
              ) : (
                'Create account'
              )}
            </button>
          </div>
        </form>

        <AuthOAuthGoogleGithub disabled />
      </AuthFormCard>

      <p className="mt-10 pb-2 text-center text-sm/6 text-gray-500 dark:text-gray-400">
        Already have an account?{' '}
        <Link
          to="/auth/login"
          className="font-semibold text-purple-600 hover:text-purple-500 dark:text-purple-400 dark:hover:text-purple-300"
        >
          Sign in
        </Link>
      </p>
    </AuthCenteredLayout>
  )
}
