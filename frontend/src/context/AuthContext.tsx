import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { authApi } from '../api'
import { AUTH_TOKEN_STORAGE_KEY, AUTH_USER_STORAGE_KEY } from '../config'
import type { LoginPayload, RegisterPayload, User } from '../types'

interface AuthContextValue {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (payload: LoginPayload) => Promise<User>
  register: (payload: RegisterPayload) => Promise<User>
  logout: () => void
  setUser: (user: User) => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

function readStoredUser(): User | null {
  const raw = localStorage.getItem(AUTH_USER_STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as User
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(AUTH_TOKEN_STORAGE_KEY),
  )
  const [user, setUserState] = useState<User | null>(() => readStoredUser())
  const [isLoading] = useState(false)

  const persist = useCallback((nextToken: string, nextUser: User) => {
    localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, nextToken)
    localStorage.setItem(AUTH_USER_STORAGE_KEY, JSON.stringify(nextUser))
    setToken(nextToken)
    setUserState(nextUser)
  }, [])

  const login = useCallback(
    async (payload: LoginPayload) => {
      const res = await authApi.login(payload)
      persist(res.token, res.user)
      return res.user
    },
    [persist],
  )

  const register = useCallback(
    async (payload: RegisterPayload) => {
      const res = await authApi.register(payload)
      persist(res.token, res.user)
      return res.user
    },
    [persist],
  )

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY)
    localStorage.removeItem(AUTH_USER_STORAGE_KEY)
    setToken(null)
    setUserState(null)
  }, [])

  const setUser = useCallback((nextUser: User) => {
    localStorage.setItem(AUTH_USER_STORAGE_KEY, JSON.stringify(nextUser))
    setUserState(nextUser)
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      isLoading,
      login,
      register,
      logout,
      setUser,
    }),
    [user, token, isLoading, login, register, logout, setUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return ctx
}
