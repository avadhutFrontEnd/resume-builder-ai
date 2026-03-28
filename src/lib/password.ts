const UPPER = /[A-Z]/
const NUMBER = /\d/
const SPECIAL = /[^A-Za-z0-9]/

export type PasswordRuleKey = 'length' | 'upper' | 'number' | 'special'

export function checkPasswordRules(password: string): Record<PasswordRuleKey, boolean> {
  return {
    length: password.length >= 8,
    upper: UPPER.test(password),
    number: NUMBER.test(password),
    special: SPECIAL.test(password),
  }
}

export function passwordMeetsPolicy(password: string): boolean {
  const r = checkPasswordRules(password)
  return r.length && r.upper && r.number && r.special
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email.trim())
}
