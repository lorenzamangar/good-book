import { createContext, useState, useEffect } from 'react'
import { supabase } from '../supabase.js'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProfile = async (nextUser) => {
      if (!nextUser) {
        setProfile(null)
        return
      }

      const { data, error } = await supabase
        .from('profiles')
        .select('id, display_name, skin_type, diagnosis_note, created_at, updated_at')
        .eq('id', nextUser.id)
        .maybeSingle()

      if (error) {
        console.error('Failed to load profile', error)
        setProfile(null)
        return
      }

      setProfile(data)
    }

    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      const nextUser = session?.user ?? null
      setUser(nextUser)
      await loadProfile(nextUser)
      setLoading(false)
    }

    getSession()

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        const nextUser = session?.user ?? null
        setUser(nextUser)
        await loadProfile(nextUser)
        setLoading(false)
      }
    )

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  const value = {
    signUp: (data) => supabase.auth.signUp(data),
    signIn: (data) => supabase.auth.signInWithPassword(data),
    signOut: () => supabase.auth.signOut(),
    refreshProfile: () => supabase
      .from('profiles')
      .select('id, display_name, skin_type, diagnosis_note, created_at, updated_at')
      .eq('id', user?.id)
      .maybeSingle()
      .then(({ data }) => {
        setProfile(data ?? null)
        return data
      }),
    user,
    profile,
    loading,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
