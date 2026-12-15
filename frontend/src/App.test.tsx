import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  sessionStorage.removeItem('wedinvite-admin-token')
  window.history.replaceState({}, '', '/')
})

describe('WedInvite invitation', () => {
  it('provides a skip link to the main invitation content', () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('API offline')))
    render(<App />)

    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#main-content')
    expect(document.getElementById('main-content')).toBeInTheDocument()
  })

  it('localizes mobile navigation labels when the language changes', () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('API offline')))
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: /change language/i }))
    const menuButton = screen.getByRole('button', { name: 'नेव्हिगेशन मेनू उघडा' })
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(menuButton)
    expect(screen.getByRole('button', { name: 'नेव्हिगेशन मेनू बंद करा' })).toHaveAttribute('aria-expanded', 'true')
  })

  it('announces mobile navigation state to assistive technology', () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('API offline')))
    render(<App />)

    const menuButton = screen.getByRole('button', { name: 'Open navigation menu' })
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(menuButton).toHaveAttribute('aria-controls', 'primary-navigation')
    fireEvent.click(menuButton)
    expect(screen.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true')
  })

  it('closes mobile navigation with Escape', () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('API offline')))
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }))
    expect(screen.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true')
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute('aria-expanded', 'false')
  })

  it('offers party sizes through the API limit of 10', () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('API offline')))
    render(<App />)
    expect(screen.getByRole('option', { name: '10' })).toBeInTheDocument()
  })

  it('submits no selected events when a guest declines', async () => {
    const fetchMock = vi.fn<typeof fetch>(async (_input, init) => {
      if (init?.method === 'POST') {
        return { ok: true, status: 201, json: async () => ({ id: 1 }) } as Response
      }
      throw new Error('API offline')
    })
    vi.stubGlobal('fetch', fetchMock)
    render(<App />)

    fireEvent.change(screen.getAllByLabelText('Your name')[0], { target: { value: 'Test Guest' } })
    fireEvent.change(screen.getByLabelText('Mobile number'), { target: { value: '0000000000' } })
    fireEvent.click(screen.getAllByRole('checkbox')[0])
    fireEvent.click(screen.getByRole('radio', { name: /regretfully declines/i }))
    fireEvent.click(screen.getByRole('button', { name: /send rsvp/i }))

    await waitFor(() => expect(screen.getByText(/response has been received/i)).toBeInTheDocument())
    const postCall = fetchMock.mock.calls.find(([, init]) => init?.method === 'POST')
    const submitted = JSON.parse(postCall?.[1]?.body as string)
    expect(submitted).toMatchObject({ attending: false, partySize: 0, eventsAttending: [] })
  })

  it('prevents duplicate RSVP submissions while a request is pending', async () => {
    let resolvePost!: (response: Response) => void
    const pendingPost = new Promise<Response>(resolve => { resolvePost = resolve })
    const fetchMock = vi.fn<typeof fetch>((_input, init) => init?.method === 'POST' ? pendingPost : Promise.reject(new Error('API offline')))
    vi.stubGlobal('fetch', fetchMock)
    render(<App />)

    fireEvent.change(screen.getAllByLabelText('Your name')[0], { target: { value: 'Test Guest' } })
    fireEvent.change(screen.getByLabelText('Mobile number'), { target: { value: '0000000000' } })
    const submitButton = screen.getByRole('button', { name: /send rsvp/i })
    fireEvent.click(submitButton)
    expect(submitButton).toBeDisabled()

    const form = submitButton.closest('form')
    expect(form).not.toBeNull()
    fireEvent.submit(form!)
    expect(fetchMock.mock.calls.filter(([, init]) => init?.method === 'POST')).toHaveLength(1)

    resolvePost({ ok: true, status: 201, json: async () => ({ id: 2 }) } as Response)
    await waitFor(() => expect(screen.getByText(/response has been received/i)).toBeInTheDocument())
    expect(screen.getByRole('button', { name: /send rsvp/i })).not.toBeDisabled()
  })

  it('prevents duplicate wish submissions while a request is pending', async () => {
    let resolvePost!: (response: Response) => void
    const pendingPost = new Promise<Response>(resolve => { resolvePost = resolve })
    const fetchMock = vi.fn<typeof fetch>((_input, init) => init?.method === 'POST' ? pendingPost : Promise.reject(new Error('API offline')))
    vi.stubGlobal('fetch', fetchMock)
    render(<App />)

    fireEvent.change(screen.getAllByLabelText('Your name')[1], { target: { value: 'Test Guest' } })
    fireEvent.change(screen.getByLabelText('Write a heartfelt wish…'), { target: { value: 'Wishing you joy.' } })
    const submitButton = screen.getByRole('button', { name: /share your wish/i })
    fireEvent.click(submitButton)
    expect(submitButton).toBeDisabled()

    const form = submitButton.closest('form')
    expect(form).not.toBeNull()
    fireEvent.submit(form!)
    expect(fetchMock.mock.calls.filter(([, init]) => init?.method === 'POST')).toHaveLength(1)

    resolvePost({ ok: true, status: 201, json: async () => ({ id: 3 }) } as Response)
    await waitFor(() => expect(screen.getByText(/your wish is with us/i)).toBeInTheDocument())
    expect(screen.getByRole('button', { name: /share your wish/i })).not.toBeDisabled()
  })

  it('shows a helpful error when guest CSV export fails', async () => {
    const fetchMock = vi.fn<typeof fetch>(input => {
      const url = String(input)
      if (url.endsWith('/api/v1/admin/dashboard')) {
        return Promise.resolve({ ok: true, json: async () => ({ totalRsvps: 0, acceptedRsvps: 0, declinedRsvps: 0, expectedAttendees: 0, eventAttendance: [] }) } as Response)
      }
      if (url.endsWith('/api/v1/admin/wishes') || url.endsWith('/api/v1/admin/rsvps')) {
        return Promise.resolve({ ok: true, json: async () => [] } as Response)
      }
      return Promise.reject(new Error('Network offline'))
    })
    vi.stubGlobal('fetch', fetchMock)
    sessionStorage.setItem('wedinvite-admin-token', 'test-token')
    window.history.replaceState({}, '', '/admin')
    render(<App />)

    await waitFor(() => expect(screen.getByRole('heading', { name: 'Guest dashboard' })).toBeInTheDocument())
    fireEvent.click(screen.getByRole('button', { name: 'Export guest CSV' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('CSV export failed. Please try again.')
  })

  it('clears the export error when a guest CSV retry succeeds', async () => {
    let exportAttempts = 0
    const fetchMock = vi.fn<typeof fetch>(input => {
      const url = String(input)
      if (url.endsWith('/api/v1/admin/rsvps/export.csv')) {
        if (++exportAttempts === 1) return Promise.reject(new Error('Network offline'))
        return Promise.resolve({ ok: true, blob: async () => new Blob(['guest_name']) } as Response)
      }
      if (url.endsWith('/api/v1/admin/dashboard')) {
        return Promise.resolve({ ok: true, json: async () => ({ totalRsvps: 0, acceptedRsvps: 0, declinedRsvps: 0, expectedAttendees: 0, eventAttendance: [] }) } as Response)
      }
      return Promise.resolve({ ok: true, json: async () => [] } as Response)
    })
    const createObjectURL = vi.fn(() => 'blob:guest-csv')
    const revokeObjectURL = vi.fn()
    vi.stubGlobal('URL', { createObjectURL, revokeObjectURL })
    const downloadClick = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    vi.stubGlobal('fetch', fetchMock)
    sessionStorage.setItem('wedinvite-admin-token', 'test-token')
    window.history.replaceState({}, '', '/admin')
    render(<App />)

    const exportButton = await screen.findByRole('button', { name: 'Export guest CSV' })
    fireEvent.click(exportButton)
    expect(await screen.findByRole('alert')).toHaveTextContent('CSV export failed. Please try again.')
    fireEvent.click(exportButton)
    await waitFor(() => expect(downloadClick).toHaveBeenCalledOnce())
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(createObjectURL).toHaveBeenCalledOnce()
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:guest-csv')
  })

  it('opens the invitation and switches to Marathi', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('API offline')))
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /open your invitation/i }))
    await waitFor(
      () => expect(screen.queryByRole('button', { name: /open your invitation/i })).not.toBeInTheDocument(),
      { timeout: 3000 },
    )
    expect(screen.getByRole('heading', { level: 1, name: /bride.*groom/i })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /change language/i }))
    expect(screen.getByRole('heading', { name: /आमची गोष्ट/i })).toBeInTheDocument()
  })
})

