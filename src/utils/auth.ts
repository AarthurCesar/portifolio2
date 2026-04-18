const STORAGE_KEY = 'portfolio_admin_session'

export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(password)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export async function verifyPassword(password: string): Promise<boolean> {
  const hash = await hashPassword(password)
  return hash === import.meta.env.VITE_ADMIN_PASSWORD_HASH
}

export function setSession(): void {
  localStorage.setItem(STORAGE_KEY, 'authenticated')
}

export function clearSession(): void {
  localStorage.removeItem(STORAGE_KEY)
}

export function isSessionActive(): boolean {
  return localStorage.getItem(STORAGE_KEY) === 'authenticated'
}
