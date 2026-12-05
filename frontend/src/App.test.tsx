import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('WedInvite invitation', () => {
  it('offers party sizes through the API limit of 10', () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('API offline')))
    render(<App />)
    expect(screen.getByRole('option', { name: '10' })).toBeInTheDocument()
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

