import { createContext, useContext, useEffect, useState } from 'react'
import { supabase, toEmail } from './lib/supabase'
const Ctx = createContext(null)
export const useAuth = () => useContext(Ctx)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(undefined)
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session) { setProfile(null); return }
    supabase.from('profiles').select('*').eq('id', session.user.id).single().then(({ data }) => setProfile(data))
  }, [session])

  const signIn = (username, password) => supabase.auth.signInWithPassword({ email: toEmail(username), password })
  const signUp = ({ username, password, firstName, lastName, section }) =>
    supabase.auth.signUp({ email: toEmail(username), password,
      options: { data: { username: username.trim().toLowerCase(), first_name: firstName.trim(), last_name: lastName.trim(), section } } })
  const signOut = () => supabase.auth.signOut()

  const value = { session, profile, loading: session === undefined || (!!session && !profile), signIn, signUp, signOut,
    isAdmin: profile?.role === 'admin',
    canAccess: (code) => code === 'COMMUN' || profile?.role === 'admin' || profile?.section === code }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
