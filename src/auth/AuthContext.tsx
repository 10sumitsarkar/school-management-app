import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { api } from '../lib/api'
import type { User } from '../types'

type AuthValue = {
  user: User | null
  login: (school: string, login: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('school_user')
    return stored ? JSON.parse(stored) : null
  })

  const value = useMemo<AuthValue>(() => ({
    user,
    async login(school, login, password) {
      const { data } = await api.post('/auth/login', { school, login, password })
      localStorage.setItem('school_token', data.token)
      localStorage.setItem('school_user', JSON.stringify(data.user))
      setUser(data.user)
    },
    async logout() {
      try { await api.post('/auth/logout') } finally {
        localStorage.removeItem('school_token')
        localStorage.removeItem('school_user')
        setUser(null)
      }
    },
  }), [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
