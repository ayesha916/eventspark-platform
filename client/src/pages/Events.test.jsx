
import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import Events from './Events'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('Events Page', () => {
  it('displays loading message while fetching events', () => {
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})))

    render(<Events />)

    expect(screen.getByText('Loading events...')).toBeInTheDocument()
  })

  it('displays events received from the API', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        {
          id: 1,
          title: 'Tech Innovation Summit 2027',
          event_date: '2027-01-15T04:30:00.000Z',
          location: 'Bangalore',
          available_seats: 50,
        },
      ],
    }))

    render(<Events />)

    expect(
      await screen.findByText('Tech Innovation Summit 2027')
    ).toBeInTheDocument()

    expect(screen.getByText('Available')).toBeInTheDocument()

    expect(
      screen.getByText((content, element) =>
        element.tagName.toLowerCase() === 'p' &&
        element.textContent.includes('50') &&
        element.textContent.includes('seats available')
      )
    ).toBeInTheDocument()
  })

  it('displays an error when the API request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Network error')))

    render(<Events />)

    expect(
      await screen.findByText(
        'Unable to load events. Please try again later.'
      )
    ).toBeInTheDocument()
  })

  it('displays a message when no events are available', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [],
    }))

    render(<Events />)

    expect(
      await screen.findByText('No events available right now.')
    ).toBeInTheDocument()
  })
})
