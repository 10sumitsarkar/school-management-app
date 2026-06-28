import { useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ChevronLeft, ChevronRight, LoaderCircle, Pencil, Plus, Search, Trash2, X } from 'lucide-react'
import { api } from '../lib/api'
import { resources } from '../config/resources'
import type { Paginated } from '../types'

type Row = Record<string, string | number | null>

export function ResourcePage({ resource }: { resource: string }) {
  const config = resources[resource]
  const client = useQueryClient()
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [drawer, setDrawer] = useState(false)
  const [form, setForm] = useState<Record<string, string>>({})
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formError, setFormError] = useState('')
  const query = useQuery({
    queryKey: ['resource', resource, search, page],
    queryFn: async () => (await api.get<Paginated<Row>>(`/resources/${resource}`, { params: { search, page } })).data,
  })
  const save = useMutation({
    mutationFn: () => editingId
      ? api.patch(`/resources/${resource}/${editingId}`, form)
      : api.post(`/resources/${resource}`, form),
    onSuccess: () => {
      setDrawer(false)
      setEditingId(null)
      setForm({})
      client.invalidateQueries({ queryKey: ['resource', resource] })
    },
    onError: (error: { response?: { data?: { message?: string } } }) => setFormError(error.response?.data?.message ?? 'Could not save this record.'),
  })
  const remove = useMutation({
    mutationFn: (id: number) => api.delete(`/resources/${resource}/${id}`),
    onSuccess: () => client.invalidateQueries({ queryKey: ['resource', resource] }),
  })
  const columns = useMemo(() => config?.columns ?? [], [config])
  function openCreate() {
    setEditingId(null)
    setForm({})
    setFormError('')
    setDrawer(true)
  }
  function openEdit(row: Row) {
    const values: Record<string, string> = {}
    for (const field of config.fields) {
      const value = row[field.name]
      values[field.name] = value === null || value === undefined ? '' : String(value).replace(' ', 'T')
    }
    setEditingId(Number(row.id))
    setForm(values)
    setFormError('')
    setDrawer(true)
  }
  if (!config) return <div className="card p-8">Unknown module.</div>

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p className="text-sm font-semibold text-violet-600">School management</p><h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{config.title}</h1><p className="mt-1 text-sm text-slate-500">{config.description}</p></div>
        {config.fields.length > 0 && <button className="btn-primary" onClick={openCreate}><Plus size={17} /> Add {config.singular}</button>}
      </div>
      <section className="card mt-7 overflow-hidden">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:p-5">
          <div className="flex max-w-sm items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5"><Search size={17} className="text-slate-400" /><input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }} className="w-full bg-transparent text-sm outline-none" placeholder={`Search ${config.title.toLowerCase()}…`} /></div>
          <p className="text-xs text-slate-400">{query.data?.total ?? 0} records</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead><tr className="border-b border-slate-100 bg-slate-50/70">{columns.map((column) => <th key={column} className="px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">{column.replaceAll('_', ' ')}</th>)}<th className="w-16 px-5 py-3" /></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {query.isLoading && <tr><td colSpan={columns.length + 1} className="h-52 text-center"><LoaderCircle className="mx-auto animate-spin text-violet-500" /></td></tr>}
              {query.isError && <tr><td colSpan={columns.length + 1} className="h-52 text-center text-rose-500">Could not load data. Confirm the Laravel API is running.</td></tr>}
              {query.data?.data.map((row) => <tr key={String(row.id)} className="group hover:bg-slate-50/70">
                {columns.map((column) => <td key={column} className="max-w-52 truncate px-5 py-3.5 text-slate-600">{column === 'status' ? <Status value={String(row[column] ?? 'active')} /> : format(row[column])}</td>)}
                <td className="px-5"><div className="flex opacity-0 transition group-hover:opacity-100">
                  <button aria-label="Edit record" onClick={() => openEdit(row)} className="rounded-lg p-2 text-slate-300 hover:bg-violet-50 hover:text-violet-600"><Pencil size={16} /></button>
                  <button aria-label="Delete record" onClick={() => confirm('Delete this record?') && remove.mutate(Number(row.id))} className="rounded-lg p-2 text-slate-300 hover:bg-rose-50 hover:text-rose-500"><Trash2 size={16} /></button>
                </div></td>
              </tr>)}
              {!query.isLoading && query.data?.data.length === 0 && <tr><td colSpan={columns.length + 1} className="h-52 text-center"><div className="font-semibold text-slate-600">No records yet</div><div className="mt-1 text-xs text-slate-400">Your first {config.singular} will appear here.</div></td></tr>}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 p-4 text-xs text-slate-400"><span>Page {query.data?.current_page ?? 1} of {query.data?.last_page ?? 1}</span><div className="flex gap-1"><button disabled={page <= 1} onClick={() => setPage(page - 1)} className="pager"><ChevronLeft size={16} /></button><button disabled={page >= (query.data?.last_page ?? 1)} onClick={() => setPage(page + 1)} className="pager"><ChevronRight size={16} /></button></div></div>
      </section>
      {drawer && <>
        <button aria-label="Close form" className="fixed inset-0 z-40 bg-slate-950/30" onClick={() => setDrawer(false)} />
        <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-lg overflow-y-auto bg-white p-6 shadow-2xl sm:p-8">
          <div className="flex items-start justify-between"><div><p className="text-sm font-semibold text-violet-600">{editingId ? 'Update record' : 'New record'}</p><h2 className="mt-1 text-2xl font-bold text-slate-900">{editingId ? 'Edit' : 'Add'} {config.singular}</h2></div><button onClick={() => setDrawer(false)} className="rounded-xl p-2 hover:bg-slate-100"><X /></button></div>
          {formError && <div className="mt-5 rounded-xl bg-rose-50 p-3 text-sm text-rose-600">{formError}</div>}
          <form className="mt-7 space-y-4" onSubmit={(e) => { e.preventDefault(); save.mutate() }}>
            {config.fields.map((field) => <label key={field.name} className="block"><span className="mb-1.5 block text-sm font-semibold text-slate-700">{field.label}{field.required && <span className="text-rose-500"> *</span>}</span>
              {field.type === 'textarea'
                ? <textarea required={field.required} value={form[field.name] ?? ''} onChange={(e) => setForm({ ...form, [field.name]: e.target.value })} className="input min-h-24 resize-y" />
                : field.type === 'select'
                  ? <select required={field.required} value={form[field.name] ?? ''} onChange={(e) => setForm({ ...form, [field.name]: e.target.value })} className="input">
                      <option value="">Select {field.label.toLowerCase()}</option>
                      {field.options?.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                    </select>
                  : <input required={field.required} type={field.type ?? 'text'} value={form[field.name] ?? ''} onChange={(e) => setForm({ ...form, [field.name]: e.target.value })} className="input" />}
            </label>)}
            <div className="flex gap-3 border-t border-slate-100 pt-6"><button type="button" onClick={() => setDrawer(false)} className="btn-secondary flex-1 justify-center">Cancel</button><button disabled={save.isPending} className="btn-primary flex-1 justify-center">{save.isPending && <LoaderCircle className="animate-spin" size={16} />} {editingId ? 'Update' : 'Save'}</button></div>
          </form>
        </aside>
      </>}
    </div>
  )
}

function format(value: Row[string]) {
  if (value === null || value === undefined || value === '') return <span className="text-slate-300">—</span>
  if (typeof value === 'string' && /^\d{4}-\d\d-\d\d[T ]/.test(value)) return new Date(value.replace(' ', 'T')).toLocaleDateString('en-IN')
  return String(value)
}
function Status({ value }: { value: string }) {
  const good = ['active', 'paid', 'approved', 'present', 'published', 'verified', 'sent'].includes(value.toLowerCase())
  const bad = ['inactive', 'rejected', 'failed', 'absent', 'overdue'].includes(value.toLowerCase())
  return <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold capitalize ${good ? 'bg-emerald-50 text-emerald-600' : bad ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'}`}>{value}</span>
}
