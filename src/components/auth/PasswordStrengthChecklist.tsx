import { CheckCircleIcon, XCircleIcon } from '@heroicons/react/20/solid'
import type { PasswordRuleKey } from '../../lib/password'
import { checkPasswordRules } from '../../lib/password'

const LABELS: Record<PasswordRuleKey, string> = {
  length: '8+ characters',
  upper: '1 uppercase letter',
  number: '1 number',
  special: '1 special character',
}

type PasswordStrengthChecklistProps = {
  password: string
  id: string
}

export function PasswordStrengthChecklist({ password, id }: PasswordStrengthChecklistProps) {
  const rules = checkPasswordRules(password)

  return (
    <ul
      id={id}
      className="mt-2 space-y-1.5 rounded-lg border border-gray-100 bg-gray-50 px-3 py-2.5 text-xs text-gray-600 dark:border-gray-600 dark:bg-gray-800/80 dark:text-gray-400"
      aria-live="polite"
    >
      {(Object.keys(LABELS) as PasswordRuleKey[]).map((key) => {
        const ok = rules[key]
        const Icon = ok ? CheckCircleIcon : XCircleIcon
        return (
          <li key={key} className="flex items-center gap-2">
            <Icon
              className={`h-4 w-4 shrink-0 ${ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-300 dark:text-gray-600'}`}
              aria-hidden
            />
            <span className={ok ? 'text-gray-800 dark:text-gray-200' : ''}>{LABELS[key]}</span>
          </li>
        )
      })}
    </ul>
  )
}
