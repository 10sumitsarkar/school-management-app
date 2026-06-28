import { useState, type ReactNode } from 'react'
import { Bell, ChevronDown, Menu, Search, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { navigation } from '../config/navigation'
import { useAuth } from '../auth/AuthContext'

export function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const roleNames = user?.roles?.map((role) => role.name) ?? []
  const visible = navigation.filter((item) => !item.roles || item.roles.some((role) => roleNames.includes(role)))
  const groups = [...new Set(visible.map((item) => item.group))]

  return (
    <div className="min-h-screen bg-slate-50 text-slate-700">
      {open && <button aria-label="Close menu" className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-20 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-violet-600 text-lg font-black text-white shadow-lg shadow-violet-200">S</div>
            <div><div className="font-bold tracking-tight text-slate-900">Schoolly</div><div className="text-xs text-slate-400">Management Suite</div></div>
          </div>
          <button className="lg:hidden" onClick={() => setOpen(false)}><X size={20} /></button>
        </div>
        <div className="mx-5 mb-5 rounded-2xl bg-violet-50 p-3">
          <p className="text-[10px] font-bold uppercase tracking-widest text-violet-500">Academic session</p>
          <div className="mt-1 flex items-center justify-between font-semibold text-slate-800"><span>2026–27</span><ChevronDown size={15} /></div>
        </div>
        <nav className="scrollbar flex-1 overflow-y-auto px-4 pb-6">
          {groups.map((group) => (
            <div key={group} className="mb-5">
              <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">{group}</p>
              <div className="space-y-1">
                {visible.filter((item) => item.group === group).map(({ label, path, icon: Icon }) => (
                  <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}
                    className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-violet-600 text-white shadow-md shadow-violet-200' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'}`}>
                    <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur sm:px-7">
          <div className="flex items-center gap-3">
            <button aria-label="Open menu" onClick={() => setOpen(true)} className="rounded-xl p-2 hover:bg-slate-100 lg:hidden"><Menu /></button>
            <div className="hidden w-72 items-center gap-2 rounded-xl bg-slate-100 px-3 py-2.5 md:flex">
              <Search size={17} className="text-slate-400" /><input aria-label="Global search" className="w-full bg-transparent text-sm outline-none" placeholder="Search anything…" />
              <kbd className="rounded bg-white px-1.5 py-0.5 text-[10px] text-slate-400">⌘K</kbd>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <button className="relative rounded-xl p-2.5 hover:bg-slate-100"><Bell size={20} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-rose-500" /></button>
            <div className="h-8 w-px bg-slate-200" />
            <button onClick={logout} className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-slate-100">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-amber-100 font-bold text-amber-700">{user?.name?.charAt(0)}</div>
              <div className="hidden text-left sm:block"><div className="text-sm font-semibold text-slate-800">{user?.name}</div><div className="text-[11px] text-slate-400">{roleNames[0] ?? 'User'}</div></div>
              <ChevronDown className="hidden sm:block" size={15} />
            </button>
          </div>
        </header>
        <main className="p-4 sm:p-7 lg:p-8">{children}</main>
      </div>
    </div>
  )
}
