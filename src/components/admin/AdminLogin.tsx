import { useState, type FormEvent } from 'react'
import { motion } from 'motion/react'
import { Lock, Eye, EyeOff } from 'lucide-react'
import { useAdminStore } from '@/store/adminStore'

export function AdminLogin() {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const { login, loginError, isLoading } = useAdminStore()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    await login(password)
  }

  return (
    <div className="min-h-screen bg-[#0d0f14] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-sm"
      >
        <div className="bg-[#161b22] border border-slate-800 rounded-2xl p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="w-12 h-12 bg-purple-600/20 border border-purple-600/30 rounded-xl flex items-center justify-center mb-4">
              <Lock size={20} className="text-purple-400" />
            </div>
            <h1 className="text-xl font-bold text-white">Admin</h1>
            <p className="text-slate-500 text-sm mt-1">Acesso restrito</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Senha"
                autoFocus
                className="w-full bg-slate-900 border border-slate-700 focus:border-purple-500 rounded-lg px-4 py-3 text-white placeholder-slate-600 outline-none transition-colors pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {loginError && (
              <p className="text-red-400 text-sm">{loginError}</p>
            )}

            <button
              type="submit"
              disabled={isLoading || !password}
              className="w-full py-3 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
            >
              {isLoading ? 'Verificando...' : 'Entrar'}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  )
}
