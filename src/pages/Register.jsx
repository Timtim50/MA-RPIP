import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth'
import AuthShell from '../components/AuthShell'
export default function Register() {
  const { signUp } = useAuth()
  const [f, setF] = useState({ firstName: '', lastName: '', username: '', password: '', section: '' })
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = async (e) => {
    e.preventDefault(); setErr('')
    if (!/^[a-zA-Z0-9._-]{3,20}$/.test(f.username)) return setErr("L'identifiant doit faire 3 à 20 caractères (lettres, chiffres, . _ -).")
    if (f.password.length < 8) return setErr('Le mot de passe doit faire au moins 8 caractères.')
    if (!f.section) return setErr('Choisis ta section.')
    setBusy(true)
    const { error } = await signUp(f)
    if (error) setErr(/registered|already/i.test(error.message) ? 'Cet identifiant est déjà pris.' : error.message)
    setBusy(false)
  }
  return (
    <AuthShell title="Rejoins ta classe" subtitle="Crée ton compte en une minute">
      <form onSubmit={submit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm font-medium">Prénom<input className="input mt-1" required value={f.firstName} onChange={set('firstName')} /></label>
          <label className="block text-sm font-medium">Nom<input className="input mt-1" required value={f.lastName} onChange={set('lastName')} /></label>
        </div>
        <label className="block text-sm font-medium">Identifiant<input className="input mt-1" required autoComplete="username" value={f.username} onChange={set('username')} /></label>
        <label className="block text-sm font-medium">Mot de passe<input className="input mt-1" type="password" required autoComplete="new-password" value={f.password} onChange={set('password')} /></label>
        <fieldset>
          <legend className="mb-1 text-sm font-medium">Ma section</legend>
          <div className="grid grid-cols-2 gap-3">
            {['PGR', 'PIM'].map((s) => (
              <label key={s} className={`cursor-pointer rounded-xl border px-4 py-3 text-center text-sm font-bold transition ${f.section === s ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-slate-200 hover:border-slate-300'}`}>
                <input type="radio" name="section" className="sr-only" value={s} checked={f.section === s} onChange={set('section')} />{s}
              </label>
            ))}
          </div>
        </fieldset>
        {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
        <button className="btn w-full" disabled={busy}>{busy ? 'Création…' : 'Créer mon compte'}</button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-500">Déjà inscrit ? <Link className="font-semibold text-brand-600" to="/connexion">Me connecter</Link></p>
    </AuthShell>
  )
}
