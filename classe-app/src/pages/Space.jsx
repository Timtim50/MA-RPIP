import { useEffect, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../auth'
export default function Space() {
  const { code } = useParams(); const { canAccess } = useAuth()
  const [subjects, setSubjects] = useState(null)
  useEffect(() => {
    supabase.from('subjects').select('*').eq('space_code', code).order('position').then(({ data }) => setSubjects(data ?? []))
  }, [code])
  if (!['PGR', 'PIM', 'COMMUN'].includes(code) || !canAccess(code)) return <Navigate to="/" replace />
  return (
    <>
      <h1 className="text-3xl font-extrabold">Espace {code}</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {subjects?.map((s) => (
          <div key={s.id} className="rounded-2xl border bg-white p-5"><div className="mb-3 grid h-11 w-11 place-items-center rounded-xl text-xl" style={{ background: s.color + '22' }}>{s.icon}</div><h2 className="font-bold">{s.name}</h2></div>
        ))}
      </div>
    </>
  )
}
