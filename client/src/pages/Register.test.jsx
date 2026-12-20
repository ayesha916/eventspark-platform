import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import Register from './Register'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('Register Page', () => {
  it('displays loading message while events are fetching', () => {
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})))

    render(<Register />)

    expect(screen.getByText('Loading events...')).toBeInTheDocument()
  })

  it('displays events received from the API', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        {
          id: 1,
          title: 'Tech Innovation Summit 2027',
        },
      ],
    }))

    render(<Register />)

    expect(
      await screen.findByRole('option', {
        name: 'Tech Innovation Summit 2027',
      })
    ).toBeInTheDocument()
  })

  it('displays booking confirmation after successful registration', async () => {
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
          bookingStatus: 'confirmed',
          message: 'Booking successful!',
          bookingId: 10,
          ticketCode: 'EVT-TEST123',
        }),
      })
    )

    render(<Register />)

    await screen.findByRole('option', {
      name: 'Tech Innovation Summit 2027',
    })

    fireEvent.change(screen.getByPlaceholderText('Enter your full name'), {
      target: { value: 'Ayesha' },
    })

    fireEvent.change(screen.getByPlaceholderText('Enter your email address'), {
      target: { value: 'ayesha@example.com' },
    })

    fireEvent.click(screen.getByRole('button', {
      name: /Confirm Registration/,
    }))

    expect(await screen.findByText('Booking Confirmed!')).toBeInTheDocument()
    expect(screen.getByText(/EVT-TEST123/)).toBeInTheDocument()
  })

  it('displays an error when booking fails', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [
          { id: 1, title: 'Tech Innovation Summit 2027' },
        ],
      })
      .mockResolvedValueOnce({
        ok: false,
        json: async () => ({
          message: 'Registration failed',
        }),
      })
    )

    render(<Register />)

    await screen.findByRole('option', {
      name: 'Tech Innovation Summit 2027',
    })

    fireEvent.change(screen.getByPlaceholderText('Enter your full name'), {
      target: { value: 'Ayesha' },
    })

    fireEvent.change(screen.getByPlaceholderText('Enter your email address'), {
      target: { value: 'ayesha@example.com' },
    })

    fireEvent.click(screen.getByRole('button', {
      name: /Confirm Registration/,
    }))

    expect(await screen.findByText('Registration failed')).toBeInTheDocument()
  })
})