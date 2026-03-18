import React, { createContext, useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import { readJson, removeKey, storageKeys, writeJson } from '../lib/storage'
import type { Session, User } from '../types'

type AuthContextValue = {
  user: User | null
  session: Session | null
  isAuthenticated: boolean
  sessionRemainingMs: number
  register: (input: User) => boolean
  login: (email: string, password: string) => boolean
  logout: () => void
  updateProfile: (next: User) => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

const SESSION_MS = 5 * 60 * 1000

function isSessionValid(session: Session | null) {
  return !!session && session.expiresAt > Date.now()
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() =>
    readJson<User>(storageKeys.user),
  )
  const [session, setSession] = useState<Session | null>(() =>
    readJson<Session>(storageKeys.session),
  )
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (!isSessionValid(session)) {
      if (session) toast.info('Session expired. Please login again.')
      removeKey(storageKeys.session)
      setSession(null)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!session) return
    const id = window.setInterval(() => setTick((t) => t + 1), 1000)
    return () => window.clearInterval(id)
  }, [session])

  useEffect(() => {
    if (!session) return
    if (session.expiresAt <= Date.now()) {
      toast.info('Session expired. Please login again.')
      removeKey(storageKeys.session)
      setSession(null)
    }
  }, [session, tick])

  const value = useMemo<AuthContextValue>(() => {
    const authed = isSessionValid(session) && !!user && user.email === session?.email
    const sessionRemainingMs = session ? Math.max(0, session.expiresAt - Date.now()) : 0

    return {
      user: authed ? user : null,
      session: authed ? session : null,
      isAuthenticated: authed,
      sessionRemainingMs,
      register: (input) => {
        if (!input.name.trim() || !input.email.trim() || !input.password.trim()) {
          toast.error('Please fill all fields.')
          return false
        }
        const existing = readJson<User>(storageKeys.user)
        if (existing?.email?.toLowerCase() === input.email.toLowerCase()) {
          toast.error('User already registered. Please login.')
          return false
        }
        const normalized: User = {
          name: input.name.trim(),
          email: input.email.trim(),
          password: input.password,
        }
        writeJson(storageKeys.user, normalized)
        setUser(normalized)
        toast.success('Registered successfully. Please login.')
        return true
      },
      login: (email, password) => {
        const stored = readJson<User>(storageKeys.user)
        if (!stored) {
          toast.error('No user found. Please register first.')
          return false
        }
        const ok =
          stored.email.toLowerCase() === email.trim().toLowerCase() &&
          stored.password === password
        if (!ok) {
          toast.error('Invalid credentials.')
          return false
        }
        const nextSession: Session = { email: stored.email, expiresAt: Date.now() + SESSION_MS }
        writeJson(storageKeys.session, nextSession)
        setUser(stored)
        setSession(nextSession)
        toast.success('Login successful.')
        return true
      },
      logout: () => {
        removeKey(storageKeys.session)
        setSession(null)
        toast.info('Logged out.')
      },
      updateProfile: (next) => {
        const cleaned: User = {
          name: next.name.trim(),
          email: next.email.trim(),
          password: next.password,
        }
        writeJson(storageKeys.user, cleaned)
        setUser(cleaned)
        if (session) {
          const nextSession: Session = { ...session, email: cleaned.email }
          writeJson(storageKeys.session, nextSession)
          setSession(nextSession)
        }
        toast.success('Profile updated.')
      },
    }
  }, [session, user, tick])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

