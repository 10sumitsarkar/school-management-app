import { describe, expect, it } from 'vitest'
import { navigation } from './navigation'
import { resources } from './resources'

describe('school module configuration', () => {
  it('includes every in-scope operational area', () => {
    for (const resource of [
      'sessions', 'classes', 'sections', 'subjects', 'departments', 'students', 'teachers', 'staff', 'parents',
      'admissions', 'attendance', 'timetable', 'exams', 'marks', 'homework', 'homework-submissions',
      'fee-structures', 'fee-invoices', 'fee-payments', 'leave-requests', 'books', 'book-loans',
      'transport-routes', 'vehicles', 'hostel-rooms', 'hostel-allocations', 'inventory', 'payroll',
      'messages', 'calendar-events', 'documents', 'id-cards', 'visitors', 'certificates',
    ]) {
      expect(resources).toHaveProperty(resource)
    }
  })

  it('provides a working form for every navigable API resource', () => {
    const resourceItems = navigation.filter((item) => item.resource)
    expect(resourceItems.length).toBeGreaterThan(30)
    for (const item of resourceItems) {
      expect(resources[item.resource!]?.fields.length, item.resource).toBeGreaterThan(0)
    }
  })

  it('does not expose subscriptions or online payments in this phase', () => {
    expect(navigation.some((item) => item.path.includes('subscription'))).toBe(false)
    expect(navigation.some((item) => item.path.includes('online-payment'))).toBe(false)
  })

  it('protects administrative navigation by role', () => {
    expect(navigation.find((item) => item.path === '/staff')?.roles).toContain('School Admin')
    expect(navigation.find((item) => item.path === '/payroll')?.roles).toContain('Accountant')
  })
})
