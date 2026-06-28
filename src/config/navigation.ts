import {
  BarChart3, BookOpen, Boxes, Building2, Bus, CalendarDays, ClipboardCheck, FileBadge2,
  FileText, GraduationCap, Home, Hotel, IdCard, Library, Mail, ReceiptIndianRupee,
  ShieldCheck, UserRoundCheck, Users, WalletCards,
} from 'lucide-react'

export type NavItem = {
  label: string
  path: string
  resource?: string
  icon: typeof Home
  group: string
  roles?: string[]
}

const admin = ['School Admin', 'Principal', 'Super Admin']

export const navigation: NavItem[] = [
  { label: 'Overview', path: '/', icon: Home, group: 'Workspace' },
  { label: 'Students', path: '/students', resource: 'students', icon: GraduationCap, group: 'People' },
  { label: 'Teachers', path: '/teachers', resource: 'teachers', icon: UserRoundCheck, group: 'People', roles: admin },
  { label: 'Staff', path: '/staff', resource: 'staff', icon: Users, group: 'People', roles: admin },
  { label: 'Parents', path: '/parents', resource: 'parents', icon: Users, group: 'People', roles: admin },
  { label: 'Admissions', path: '/admissions', resource: 'admissions', icon: ClipboardCheck, group: 'People', roles: admin },
  { label: 'Sessions', path: '/sessions', resource: 'sessions', icon: Building2, group: 'Academics', roles: admin },
  { label: 'Classes', path: '/classes', resource: 'classes', icon: Building2, group: 'Academics', roles: admin },
  { label: 'Sections', path: '/sections', resource: 'sections', icon: Building2, group: 'Academics', roles: admin },
  { label: 'Subjects', path: '/subjects', resource: 'subjects', icon: BookOpen, group: 'Academics', roles: admin },
  { label: 'Departments', path: '/departments', resource: 'departments', icon: Building2, group: 'Academics', roles: admin },
  { label: 'Attendance', path: '/attendance', resource: 'attendance', icon: ShieldCheck, group: 'Academics' },
  { label: 'Timetable', path: '/timetable', resource: 'timetable', icon: CalendarDays, group: 'Academics' },
  { label: 'Examinations', path: '/exams', resource: 'exams', icon: FileText, group: 'Academics' },
  { label: 'Marks & results', path: '/marks', resource: 'marks', icon: BarChart3, group: 'Academics' },
  { label: 'Homework', path: '/homework', resource: 'homework', icon: BookOpen, group: 'Academics' },
  { label: 'Submissions', path: '/homework-submissions', resource: 'homework-submissions', icon: ClipboardCheck, group: 'Academics' },
  { label: 'Fee structures', path: '/fee-structures', resource: 'fee-structures', icon: ReceiptIndianRupee, group: 'Finance', roles: [...admin, 'Accountant'] },
  { label: 'Fee invoices', path: '/fee-invoices', resource: 'fee-invoices', icon: ReceiptIndianRupee, group: 'Finance' },
  { label: 'Collections', path: '/fee-payments', resource: 'fee-payments', icon: WalletCards, group: 'Finance', roles: [...admin, 'Accountant'] },
  { label: 'Payroll', path: '/payroll', resource: 'payroll', icon: WalletCards, group: 'Finance', roles: [...admin, 'Accountant'] },
  { label: 'Library', path: '/books', resource: 'books', icon: Library, group: 'Operations' },
  { label: 'Issue & return', path: '/book-loans', resource: 'book-loans', icon: BookOpen, group: 'Operations' },
  { label: 'Transport', path: '/transport-routes', resource: 'transport-routes', icon: Bus, group: 'Operations' },
  { label: 'Vehicles & drivers', path: '/vehicles', resource: 'vehicles', icon: Bus, group: 'Operations' },
  { label: 'Hostel', path: '/hostel-rooms', resource: 'hostel-rooms', icon: Hotel, group: 'Operations' },
  { label: 'Room allocations', path: '/hostel-allocations', resource: 'hostel-allocations', icon: Hotel, group: 'Operations' },
  { label: 'Inventory', path: '/inventory', resource: 'inventory', icon: Boxes, group: 'Operations', roles: admin },
  { label: 'Leave', path: '/leave-requests', resource: 'leave-requests', icon: CalendarDays, group: 'Engagement' },
  { label: 'Messages', path: '/messages', resource: 'messages', icon: Mail, group: 'Engagement' },
  { label: 'Calendar', path: '/calendar-events', resource: 'calendar-events', icon: CalendarDays, group: 'Engagement' },
  { label: 'Documents', path: '/documents', resource: 'documents', icon: FileText, group: 'Engagement' },
  { label: 'ID cards', path: '/id-cards', resource: 'id-cards', icon: IdCard, group: 'Engagement' },
  { label: 'Visitors', path: '/visitors', resource: 'visitors', icon: Users, group: 'Administration', roles: [...admin, 'Receptionist'] },
  { label: 'Certificates', path: '/certificates', resource: 'certificates', icon: FileBadge2, group: 'Administration', roles: admin },
  { label: 'Reports', path: '/reports', icon: BarChart3, group: 'Administration', roles: [...admin, 'Accountant'] },
]
