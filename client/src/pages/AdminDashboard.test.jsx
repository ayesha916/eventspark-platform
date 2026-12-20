
import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent,  cleanup } from '@testing-library/react'
import AdminDashboard from './AdminDashboard'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('Admin Dashboard', () => {
  it('displays loading message', () => {
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})))

    render(<AdminDashboard />)

    expect(screen.getByText('Loading dashboard data...')).toBeInTheDocument()
  })

  it('displays event statistics and registrant details', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [
          { id: 1, title: 'Tech Innovation Summit 2027' },
        ],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          eventId: 1,
          registrants: [
            {
              id: 1,
              attendee_name: 'Ayesha',
              attendee_email: 'ayesha@example.com',
              ticket_count: 2,
              booking_status: 'confirmed',
            },
          ],
        }),
      })
    )

    render(<AdminDashboard />)

    expect(await screen.findByText('Ayesha')).toBeInTheDocument()
    expect(screen.getByText('ayesha@example.com')).toBeInTheDocument()
    expect(screen.getByText('Tech Innovation Summit 2027')).toBeInTheDocument()
    expect(screen.getByText('Confirmed')).toBeInTheDocument()
    expect(screen.getByText('2', { selector: '.stat-card h2' })).toBeInTheDocument()
  })

  it('opens the create event form', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
    )

    render(<AdminDashboard />)

    await screen.findByText('Recent Registrants')

    fireEvent.click(screen.getByRole('button', {
      name: '+ Create New Event',
    }))

    expect(screen.getByText('Create New Event')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter event title')).toBeInTheDocument()
  })
})
