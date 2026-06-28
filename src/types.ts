export type Role = { id: number; name: string }
export type User = { id: number; name: string; email?: string; phone?: string; avatar?: string; roles: Role[] }

export type DashboardData = {
  students: number
  teachers: number
  staff: number
  attendance_rate: number
  fees_collected: number
  fees_outstanding: number
  pending_admissions: number
  pending_leave: number
  upcoming_events: Array<{ id: number; title: string; type: string; starts_at: string }>
  recent_messages: Array<{ id: number; subject: string; recipient_type: string; created_at: string }>
}

export type Paginated<T> = {
  data: T[]
  current_page: number
  last_page: number
  total: number
}
