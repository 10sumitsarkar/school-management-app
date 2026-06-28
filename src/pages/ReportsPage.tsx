import { BarChart3, Download, FileSpreadsheet, PieChart } from 'lucide-react'

export function ReportsPage() {
  const reports = [
    ['Attendance summary', 'Class and student-wise attendance trends', BarChart3],
    ['Fee collection report', 'Collections, concessions and outstanding dues', PieChart],
    ['Academic performance', 'Exam, subject and class-wise result analytics', BarChart3],
    ['Student master report', 'Enrollment and demographic information', FileSpreadsheet],
  ]
  return <div><p className="text-sm font-semibold text-violet-600">Insights</p><h1 className="mt-1 text-3xl font-bold text-slate-900">Reports & analytics</h1><p className="mt-1 text-sm text-slate-500">Operational insight across academics, finance and people.</p>
    <div className="mt-7 grid gap-4 md:grid-cols-2">{reports.map(([title, description, Icon]) => <div key={String(title)} className="card flex items-start gap-4 p-6"><div className="icon-box violet"><Icon size={20} /></div><div className="flex-1"><h2 className="font-bold text-slate-900">{String(title)}</h2><p className="mt-1 text-sm text-slate-400">{String(description)}</p><button className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-600"><Download size={15} /> Export report</button></div></div>)}</div>
  </div>
}
