import { Link } from 'react-router-dom'
import { AuthCenteredLayout, AuthFormCard } from '../components/auth/AuthCenteredLayout'

export function ForgotPasswordPage() {
  return (
    <AuthCenteredLayout
      title="Forgot password"
      subtitle="We’ll email you reset instructions when this flow is connected."
    >
      <AuthFormCard>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Placeholder for EPIC-AUTH-US-4. Use the link below to return to sign in.
        </p>
        <Link
          to="/auth/login"
          className="mt-6 inline-flex w-full justify-center rounded-lg bg-purple-600 px-4 py-2.5 text-sm/6 font-semibold text-white shadow-sm hover:bg-purple-500 dark:bg-purple-500 dark:hover:bg-purple-400"
        >
          Back to sign in
        </Link>
      </AuthFormCard>
    </AuthCenteredLayout>
  )
}
