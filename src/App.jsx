import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './auth'
import Layout from './components/Layout'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import Space from './pages/Space'

function Private({ children }) {
  const { session, loading } = useAuth()
  if (loading) return <p className="p-8 text-sm text-slate-500">Chargement…</p>
  return session ? children : <Navigate to="/connexion" replace />
}
export default function App() {
  const { session } = useAuth()
  return (
    <Routes>
      <Route path="/connexion" element={session ? <Navigate to="/" replace /> : <Login />} />
      <Route path="/inscription" element={session ? <Navigate to="/" replace /> : <Register />} />
      <Route element={<Private><Layout /></Private>}>
        <Route path="/" element={<Home />} />
        <Route path="/espace/:code" element={<Space />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
