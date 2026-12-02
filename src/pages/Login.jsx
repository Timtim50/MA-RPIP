import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth'
import AuthShell from '../components/AuthShell'
export default function Login() {
  const { signIn } = useAuth()
  const [f, setF] = useState({ username: '', password: '' })
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setErr('')
    const { error } = await signIn(f.username, f.password)
    if (error) setErr('Identifiant ou mot de passe incorrect.')
    setBusy(false)
  }
  return (
    <AuthShell title="Content de te revoir" subtitle="Connecte-toi à l'espace de la classe">
      <form onSubmit={submit} className="space-y-4">
        <label className="block text-sm font-medium">Identifiant<input className="input mt-1" required autoComplete="username" value={f.username} onChange={(e) => setF({ ...f, username: e.target.value })} /></label>
        <label className="block text-sm font-medium">Mot de passe<input className="input mt-1" type="password" required autoComplete="current-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></label>
        {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
        <button className="btn w-full" disabled={busy}>{busy ? 'Connexion…' : 'Se connecter'}</button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-500">Pas encore de compte ? <Link className="font-semibold text-brand-600" to="/inscription">Créer mon compte</Link></p>
    </AuthShell>
  )
}
