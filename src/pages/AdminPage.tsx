import { useEffect } from 'react'
import { useAdminStore } from '@/store/adminStore'
import { AdminLogin } from '@/components/admin/AdminLogin'
import { AdminDashboard } from '@/components/admin/AdminDashboard'

export function AdminPage() {
  const { isAuthenticated, checkSession } = useAdminStore()

  useEffect(() => {
    checkSession()
  }, [checkSession])

  return isAuthenticated ? <AdminDashboard /> : <AdminLogin />
}
