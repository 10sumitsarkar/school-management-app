import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './auth/AuthContext'
import { AppShell } from './components/AppShell'
import { navigation } from './config/navigation'
import { DashboardPage } from './pages/DashboardPage'
import { LoginPage } from './pages/LoginPage'
import { ReportsPage } from './pages/ReportsPage'
import { ResourcePage } from './pages/ResourcePage'
import { AdmissionPage } from './pages/AdmissionPage'

function ProtectedApp() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <AppShell><Routes>
    <Route path="/" element={<DashboardPage />} />
    <Route path="/reports" element={<ReportsPage />} />
    {navigation.filter((item) => item.resource).map((item) => <Route key={item.path} path={item.path} element={<ResourcePage resource={item.resource!} />} />)}
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></AppShell>
}

export default function App() {
  return <Routes><Route path="/login" element={<LoginPage />} /><Route path="/apply" element={<AdmissionPage />} /><Route path="/*" element={<ProtectedApp />} /></Routes>
}
