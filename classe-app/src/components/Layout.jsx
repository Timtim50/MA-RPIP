import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { Home, Lock, LogOut, Menu, X, Users, Shield } from 'lucide-react'
import { useAuth } from '../auth'
const SPACES = [['PGR', 'Espace PGR'], ['PIM', 'Espace PIM'], ['COMMUN', 'Espace commun']]
export default function Layout() {
  const { profile, signOut, canAccess, isAdmin } = useAuth()
  const [open, setOpen] = useState(false)
  const link = ({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-100'}`
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b bg-white px-4 py-3 lg:hidden">
        <span className="font-extrabold">Ma classe</span>
        <button aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </header>
      <aside onClick={() => setOpen(false)} className={`${open ? 'block' : 'hidden'} fixed inset-x-0 bottom-0 top-[53px] z-10 overflow-y-auto bg-white p-4 lg:static lg:block lg:border-r`}>
        <div className="hidden items-center gap-3 px-2 pb-6 lg:flex">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-600 font-extrabold text-white">C</span>
          <span className="text-lg font-extrabold">Ma classe</span>
        </div>
        <nav className="space-y-1">
          <NavLink to="/" end className={link}><Home size={18} />Accueil</NavLink>
          <p className="px-3 pb-1 pt-5 text-xs font-semibold text-slate-400">Espaces</p>
          {SPACES.map(([code, label]) => canAccess(code)
            ? <NavLink key={code} to={`/espace/${code}`} className={link}><Users size={18} />{label}</NavLink>
            : <span key={code} className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-300"><Lock size={18} />{label}</span>)}
          {isAdmin && <p className="flex items-center gap-2 px-3 pt-5 text-xs font-semibold text-brand-600"><Shield size={14} />Compte administrateur</p>}
        </nav>
        <div className="mt-8 rounded-2xl bg-slate-50 p-3">
          <p className="text-sm font-bold">{profile.first_name} {profile.last_name}</p>
          <p className="text-xs text-slate-500">@{profile.username} · {profile.section}</p>
          <button onClick={signOut} className="mt-3 flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-red-600"><LogOut size={16} />Se déconnecter</button>
        </div>
      </aside>
      <main className="mx-auto w-full max-w-5xl p-5 lg:p-10"><Outlet /></main>
    </div>
  )
}
