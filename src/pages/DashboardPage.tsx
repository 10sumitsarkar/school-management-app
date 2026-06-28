import { useQuery } from '@tanstack/react-query'
import { ArrowUpRight, CalendarDays, ClipboardCheck, GraduationCap, IndianRupee, MoreHorizontal, UserRoundCheck, Users } from 'lucide-react'
import { api } from '../lib/api'
import type { DashboardData } from '../types'

const fallback: DashboardData = {
  students: 2480, teachers: 142, staff: 68, attendance_rate: 94.6, fees_collected: 842500,
  fees_outstanding: 126300, pending_admissions: 18, pending_leave: 7,
  upcoming_events: [
    { id: 1, title: 'Parent–Teacher Meeting', type: 'PTM', starts_at: '2026-07-02 09:00:00' },
    { id: 2, title: 'Unit Test — Term I', type: 'Exam', starts_at: '2026-07-08 08:30:00' },
    { id: 3, title: 'Founders Day', type: 'Event', starts_at: '2026-07-16 10:00:00' },
  ],
  recent_messages: [],
}

const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

export function DashboardPage() {
  const { data = fallback } = useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => (await api.get<{ data: DashboardData }>('/dashboard')).data.data,
    retry: false,
  })
  const cards = [
    { label: 'Total students', value: data.students.toLocaleString('en-IN'), delta: '+4.8%', icon: GraduationCap, color: 'violet' },
    { label: 'Teaching staff', value: data.teachers.toLocaleString('en-IN'), delta: '+2 this month', icon: UserRoundCheck, color: 'blue' },
    { label: 'Today’s attendance', value: `${data.attendance_rate}%`, delta: '+1.2%', icon: ClipboardCheck, color: 'emerald' },
    { label: 'Fees collected', value: money.format(data.fees_collected), delta: '82% of target', icon: IndianRupee, color: 'amber' },
  ]

  return (
    <div>
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div><p className="text-sm text-slate-400">Friday, 27 June 2026</p><h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Good afternoon, Admin 👋</h1><p className="mt-1 text-sm text-slate-500">Here’s what’s happening across your school today.</p></div>
        <button className="btn-secondary"><CalendarDays size={17} /> Academic calendar</button>
      </div>
      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, delta, icon: Icon, color }) => (
          <div key={label} className="card p-5">
            <div className="flex items-start justify-between"><div className={`icon-box ${color}`}><Icon size={20} /></div><button className="text-slate-300 hover:text-slate-600"><MoreHorizontal /></button></div>
            <p className="mt-5 text-sm text-slate-400">{label}</p><div className="mt-1 flex items-end justify-between"><p className="text-2xl font-bold tracking-tight text-slate-900">{value}</p><span className="text-xs font-semibold text-emerald-600">{delta}</span></div>
          </div>
        ))}
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.45fr_.85fr]">
        <section className="card p-5 sm:p-6">
          <div className="flex items-center justify-between"><div><h2 className="section-title">Attendance overview</h2><p className="section-subtitle">Weekly attendance across all grades</p></div><select className="select"><option>This week</option><option>This month</option></select></div>
          <div className="mt-8 flex h-60 items-end gap-3 sm:gap-5">
            {[88, 94, 91, 97, 95, 78].map((height, index) => (
              <div key={index} className="flex h-full flex-1 flex-col justify-end gap-2 text-center">
                <span className="text-xs font-semibold text-slate-500">{height}%</span>
                <div className="group relative mx-auto w-full max-w-12 rounded-t-lg bg-violet-100 transition hover:bg-violet-200"><div className="absolute bottom-0 w-full rounded-t-lg bg-violet-600" style={{ height: `${height}%` }} /></div>
                <span className="text-xs text-slate-400">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][index]}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="card p-5 sm:p-6">
          <div className="flex items-center justify-between"><div><h2 className="section-title">Fee collection</h2><p className="section-subtitle">Current academic session</p></div><button className="text-slate-300"><MoreHorizontal /></button></div>
          <div className="mx-auto mt-7 grid h-36 w-36 place-items-center rounded-full" style={{ background: 'conic-gradient(#7c3aed 0 82%, #ede9fe 82% 100%)' }}>
            <div className="grid h-28 w-28 place-items-center rounded-full bg-white text-center"><div><div className="text-2xl font-bold text-slate-900">82%</div><div className="text-[10px] text-slate-400">Collected</div></div></div>
          </div>
          <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
            <div className="flex justify-between text-sm"><span className="text-slate-400">Collected</span><strong className="text-slate-800">{money.format(data.fees_collected)}</strong></div>
            <div className="flex justify-between text-sm"><span className="text-slate-400">Outstanding</span><strong className="text-rose-500">{money.format(data.fees_outstanding)}</strong></div>
          </div>
        </section>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <section className="card p-5 sm:p-6">
          <div className="flex items-center justify-between"><div><h2 className="section-title">Upcoming events</h2><p className="section-subtitle">Never miss what’s next</p></div><button className="text-sm font-semibold text-violet-600">View calendar</button></div>
          <div className="mt-5 divide-y divide-slate-100">
            {data.upcoming_events.map((event) => {
              const date = new Date(event.starts_at.replace(' ', 'T'))
              return <div key={event.id} className="flex items-center gap-4 py-3.5"><div className="w-12 rounded-xl bg-violet-50 py-2 text-center"><div className="text-[10px] font-bold uppercase text-violet-500">{date.toLocaleString('en', { month: 'short' })}</div><div className="font-bold text-slate-800">{date.getDate()}</div></div><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-slate-800">{event.title}</p><p className="text-xs text-slate-400">{event.type} · {date.toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })}</p></div><ArrowUpRight size={17} className="text-slate-300" /></div>
            })}
          </div>
        </section>
        <section className="card p-5 sm:p-6">
          <div className="flex items-center justify-between"><div><h2 className="section-title">Needs attention</h2><p className="section-subtitle">Items waiting for action</p></div></div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Attention icon={Users} label="Admission applications" value={data.pending_admissions} color="violet" />
            <Attention icon={CalendarDays} label="Leave requests" value={data.pending_leave} color="amber" />
            <Attention icon={IndianRupee} label="Fee defaulters" value={24} color="rose" />
            <Attention icon={ClipboardCheck} label="Marks to approve" value={8} color="blue" />
          </div>
        </section>
      </div>
    </div>
  )
}

function Attention({ icon: Icon, label, value, color }: { icon: typeof Users; label: string; value: number; color: string }) {
  return <button className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 text-left transition hover:border-violet-200 hover:bg-violet-50/30"><div className={`icon-box small ${color}`}><Icon size={17} /></div><div><div className="text-lg font-bold text-slate-900">{value}</div><div className="text-xs text-slate-400">{label}</div></div></button>
}
