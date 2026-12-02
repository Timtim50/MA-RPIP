import { Link } from 'react-router-dom'
import { useAuth } from '../auth'
export default function Home() {
  const { profile, canAccess } = useAuth()
  const spaces = [['PGR', 'Cours pros PGR et projets de groupe'], ['PIM', 'Cours pros PIM et projets de groupe'], ['COMMUN', 'Matières générales, pour toute la classe']]
  return (
    <>
      <h1 className="text-3xl font-extrabold">Bonjour {profile.first_name} 👋</h1>
      <p className="mt-1 text-slate-500">Voici tes espaces. Les documents, l'entraide et la recherche arrivent aux prochaines étapes.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {spaces.map(([code, desc]) => canAccess(code)
          ? <Link key={code} to={`/espace/${code}`} className="rounded-2xl border bg-white p-5 transition hover:border-brand-500 hover:shadow-md"><h2 className="font-extrabold">{code}</h2><p className="mt-1 text-sm text-slate-500">{desc}</p></Link>
          : <div key={code} className="rounded-2xl border border-dashed p-5 text-slate-300"><h2 className="font-extrabold">{code}</h2><p className="mt-1 text-sm">Réservé à l'autre section</p></div>)}
      </div>
    </>
  )
}
