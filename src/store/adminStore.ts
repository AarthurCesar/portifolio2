import { create } from 'zustand'
import { verifyPassword, setSession, clearSession, isSessionActive } from '@/utils/auth'

interface AdminStore {
  isAuthenticated: boolean
  loginError: string
  isLoading: boolean
  attemptCount: number
  cooldownUntil: number | null
  checkSession: () => void
  login: (password: string) => Promise<boolean>
  logout: () => void
}

export const useAdminStore = create<AdminStore>((set, get) => ({
  isAuthenticated: false,
  loginError: '',
  isLoading: false,
  attemptCount: 0,
  cooldownUntil: null,

  checkSession: () => {
    set({ isAuthenticated: isSessionActive() })
  },

  login: async (password: string) => {
    const { attemptCount, cooldownUntil } = get()
    const now = Date.now()

    if (cooldownUntil && now < cooldownUntil) {
      const seconds = Math.ceil((cooldownUntil - now) / 1000)
      set({ loginError: `Aguarde ${seconds}s para tentar novamente.` })
      return false
    }

    set({ isLoading: true, loginError: '' })
    const valid = await verifyPassword(password)

    if (valid) {
      setSession()
      set({ isAuthenticated: true, isLoading: false, attemptCount: 0, loginError: '' })
      return true
    }

    const newAttempts = attemptCount + 1
    const cooldown = newAttempts >= 3 ? now + 30000 : null

    set({
      isLoading: false,
      attemptCount: newAttempts,
      cooldownUntil: cooldown,
      loginError: cooldown
        ? 'Muitas tentativas. Aguarde 30 segundos.'
        : 'Senha incorreta.',
    })
    return false
  },

  logout: () => {
    clearSession()
    set({ isAuthenticated: false, attemptCount: 0, loginError: '' })
  },
}))
