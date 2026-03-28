import { Link } from 'react-router-dom'

type AuthFooterLinksProps = {
  variant: 'register' | 'login'
}

export function AuthFooterLinks({ variant }: AuthFooterLinksProps) {
  if (variant === 'register') {
    return (
      <p className="text-center text-sm text-slate-600">
        Already have an account?{' '}
        <Link
          to="/auth/login"
          className="font-semibold text-purple-600 hover:text-purple-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
        >
          Sign in
        </Link>
      </p>
    )
  }

  return (
    <p className="text-center text-sm text-slate-600">
      Don&apos;t have an account?{' '}
      <Link
        to="/auth/register"
        className="font-semibold text-purple-600 hover:text-purple-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
      >
        Create one
      </Link>
    </p>
  )
}
