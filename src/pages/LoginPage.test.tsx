import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { AuthProvider } from '../auth/AuthContext'
import { LoginPage } from './LoginPage'

describe('LoginPage', () => {
  beforeEach(() => localStorage.clear())

  it('shows tenant-aware credentials and accessible controls', () => {
    render(<MemoryRouter><AuthProvider><LoginPage /></AuthProvider></MemoryRouter>)
    expect(screen.getByRole('heading', { name: /sign in to your school/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/school code/i)).toHaveValue('demo-school')
    expect(screen.getByLabelText(/email or phone/i)).toHaveValue('admin@demo.school')
    expect(screen.getByRole('button', { name: /^sign in$/i })).toBeEnabled()
  })
})
