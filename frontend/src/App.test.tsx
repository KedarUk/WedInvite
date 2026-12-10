import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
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

