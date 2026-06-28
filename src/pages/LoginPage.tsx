import { useState } from 'react'
import { Eye, EyeOff, GraduationCap, LoaderCircle } from 'lucide-react'
import { Navigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export function LoginPage() {
  const { user, login } = useAuth()
  const [school, setSchool] = useState('demo-school')
  const [email, setEmail] = useState('admin@demo.school')
  const [password, setPassword] = useState('password')
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (user) return <Navigate to="/" replace />

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    setBusy(true); setError('')
    try { await login(school, email, password) }
    catch (reason: unknown) {
      const responseError = reason as { response?: { data?: { message?: string } } }
      setError(responseError.response?.data?.message ?? 'Unable to sign in. Check that the API is running.')
    } finally { setBusy(false) }
  }

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-[1.05fr_.95fr]">
      <div className="relative hidden overflow-hidden bg-violet-700 p-14 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -left-28 -top-28 h-96 w-96 rounded-full border-[70px] border-white/5" />
        <div className="absolute -bottom-40 -right-24 h-[32rem] w-[32rem] rounded-full bg-indigo-500/30 blur-2xl" />
        <div className="relative flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-violet-700"><GraduationCap /></div><span className="text-xl font-bold">Schoolly</span></div>
        <div className="relative max-w-xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[.25em] text-violet-200">One connected campus</p>
          <h1 className="text-5xl font-bold leading-tight tracking-tight">Everything your school needs to thrive.</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-violet-100">Academics, people, finance and communication—thoughtfully organized for every role.</p>
          <div className="mt-12 grid grid-cols-3 gap-3">
            {[['98.4%', 'Attendance'], ['₹8.4L', 'Collected'], ['2,480', 'Students']].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur"><div className="text-2xl font-bold">{value}</div><div className="mt-1 text-xs text-violet-200">{label}</div></div>
            ))}
          </div>
        </div>
        <p className="relative text-xs text-violet-200">Secure · Tenant isolated · Role based</p>
      </div>
      <div className="flex items-center justify-center p-6 sm:p-12">
        <form onSubmit={submit} className="w-full max-w-md">
          <div className="mb-9 lg:hidden"><div className="inline-flex items-center gap-2 font-bold text-slate-900"><GraduationCap className="text-violet-600" /> Schoolly</div></div>
          <p className="text-sm font-semibold text-violet-600">Welcome back</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Sign in to your school</h2>
          <p className="mt-2 text-sm text-slate-500">Use your school code and account credentials.</p>
          {error && <div role="alert" className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}
          <div className="mt-8 space-y-5">
            <label className="block"><span className="mb-2 block text-sm font-semibold text-slate-700">School code</span><input value={school} onChange={(e) => setSchool(e.target.value)} required className="input" /></label>
            <label className="block"><span className="mb-2 block text-sm font-semibold text-slate-700">Email or phone</span><input value={email} onChange={(e) => setEmail(e.target.value)} required className="input" /></label>
            <label className="block"><span className="mb-2 block text-sm font-semibold text-slate-700">Password</span><div className="relative"><input value={password} onChange={(e) => setPassword(e.target.value)} type={show ? 'text' : 'password'} required className="input pr-12" /><button type="button" aria-label="Toggle password visibility" onClick={() => setShow(!show)} className="absolute right-3 top-3 text-slate-400">{show ? <EyeOff size={19} /> : <Eye size={19} />}</button></div></label>
          </div>
          <div className="mt-5 flex items-center justify-between text-sm"><label className="flex items-center gap-2"><input type="checkbox" className="accent-violet-600" /> Remember me</label><button type="button" className="font-semibold text-violet-600">Forgot password?</button></div>
          <button disabled={busy} className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3.5 font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700 disabled:opacity-60">
            {busy && <LoaderCircle className="animate-spin" size={18} />} Sign in
          </button>
          <Link to="/apply" className="mt-3 flex w-full justify-center rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50">Apply for admission</Link>
          <p className="mt-7 text-center text-xs text-slate-400">Demo: admin@demo.school / password</p>
        </form>
      </div>
    </div>
  )
}
