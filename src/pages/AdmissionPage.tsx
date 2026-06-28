import { useState } from 'react'
import { ArrowLeft, CheckCircle2, GraduationCap, LoaderCircle, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { api } from '../lib/api'

type Status = { reference: string; student_name: string; status: string; review_notes?: string }

export function AdmissionPage() {
  const [form, setForm] = useState({ student_name: '', guardian_name: '', phone: '', email: '', class_id: '' })
  const [reference, setReference] = useState('')
  const [lookup, setLookup] = useState('')
  const [status, setStatus] = useState<Status | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function submit(event: React.FormEvent) {
    event.preventDefault(); setBusy(true); setError('')
    try {
      const { data } = await api.post('/public/admissions', form)
      setReference(data.data.reference)
    } catch { setError('We could not submit the application. Please review the details and try again.') }
    finally { setBusy(false) }
  }

  async function track(event: React.FormEvent) {
    event.preventDefault(); setBusy(true); setError('')
    try { setStatus((await api.get(`/public/admissions/${lookup}`)).data.data) }
    catch { setError('No application was found for that reference number.') }
    finally { setBusy(false) }
  }

  return <div className="min-h-screen bg-slate-50">
    <header className="border-b border-slate-200 bg-white"><div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4"><div className="flex items-center gap-3 font-bold text-slate-900"><div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-600 text-white"><GraduationCap /></div> Green Valley Public School</div><Link to="/login" className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600"><ArrowLeft size={16} /> Back to login</Link></div></header>
    <main className="mx-auto grid max-w-6xl gap-6 px-5 py-10 lg:grid-cols-[1.3fr_.7fr]">
      <section className="card p-6 sm:p-9">
        {reference ? <div className="py-16 text-center"><CheckCircle2 size={54} className="mx-auto text-emerald-500" /><h1 className="mt-5 text-3xl font-bold text-slate-900">Application submitted</h1><p className="mx-auto mt-3 max-w-md text-slate-500">Keep this reference number safe. You can use it to track the review status.</p><div className="mx-auto mt-6 max-w-sm rounded-2xl bg-violet-50 p-4 font-mono font-bold text-violet-700">{reference}</div><button onClick={() => { setReference(''); setForm({ student_name: '', guardian_name: '', phone: '', email: '', class_id: '' }) }} className="btn-secondary mt-7">Submit another application</button></div> :
          <><p className="text-sm font-semibold text-violet-600">Online admission 2026–27</p><h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Apply for admission</h1><p className="mt-2 text-sm text-slate-500">Enter the prospective student and primary guardian information.</p>
          {error && <div role="alert" className="mt-5 rounded-xl bg-rose-50 p-3 text-sm text-rose-600">{error}</div>}
          <form onSubmit={submit} className="mt-7 grid gap-5 sm:grid-cols-2">
            {[
              ['student_name','Student full name','text',true], ['guardian_name','Guardian full name','text',true],
              ['phone','Guardian phone','tel',true], ['email','Guardian email','email',false], ['class_id','Class applied for (ID)','number',false],
            ].map(([name,label,type,required]) => <label key={String(name)} className={name === 'class_id' ? 'sm:col-span-2' : ''}><span className="mb-2 block text-sm font-semibold text-slate-700">{label}{required && ' *'}</span><input className="input" type={String(type)} required={Boolean(required)} value={form[String(name) as keyof typeof form]} onChange={(event) => setForm({ ...form, [String(name)]: event.target.value })} /></label>)}
            <button disabled={busy} className="btn-primary justify-center py-3 sm:col-span-2">{busy && <LoaderCircle size={17} className="animate-spin" />} Submit application</button>
          </form></>}
      </section>
      <aside className="card h-fit p-6">
        <h2 className="text-lg font-bold text-slate-900">Track application</h2><p className="mt-1 text-sm text-slate-500">Enter the reference received after submission.</p>
        <form onSubmit={track} className="mt-5 space-y-3"><input required className="input" placeholder="Application reference" value={lookup} onChange={(event) => setLookup(event.target.value)} /><button className="btn-secondary w-full justify-center"><Search size={16} /> Check status</button></form>
        {status && <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-4"><p className="text-xs uppercase tracking-wide text-slate-400">{status.student_name}</p><p className="mt-1 font-bold capitalize text-slate-900">{status.status}</p>{status.review_notes && <p className="mt-2 text-sm text-slate-500">{status.review_notes}</p>}</div>}
      </aside>
    </main>
  </div>
}
