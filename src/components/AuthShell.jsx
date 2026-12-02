export default function AuthShell({ title, subtitle, children }) {
  return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-brand-50 to-slate-50 p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl shadow-brand-100/60">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-600 text-lg font-extrabold text-white">C</span>
          <div><h1 className="text-xl font-extrabold">{title}</h1><p className="text-sm text-slate-500">{subtitle}</p></div>
        </div>
        {children}
      </div>
    </main>
  )
}
