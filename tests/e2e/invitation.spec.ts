import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.route('**/api/v1/wedding', route => route.fulfill({ json: {
    brideName: 'Bride', groomName: 'Groom', date: '2099-01-02T10:30:00+05:30', venueName: 'Venue name',
    venueAddress: 'Venue address', welcomeMessage: 'Join us for a joyful celebration.',
    story: [{ year: '20XX', title: 'First memory', description: 'Add a short story here.' }], gallery: [],
  } }))
  await page.route('**/api/v1/events', route => route.fulfill({ json: [{ id: 3, title: 'Wedding Ceremony', startsAt: '2099-01-02T10:30:00+05:30', venue: 'Venue name', address: 'Venue address', description: 'Join our families.', dressCode: 'Traditional', eventType: 'WEDDING' }] }))
  await page.route('**/api/v1/wishes/approved', route => route.fulfill({ json: [] }))
})

test('opens the bilingual invitation and moves through its sections', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /open your invitation/i }).click()
  await expect(page.getByRole('heading', { name: /bride/i })).toBeVisible()
  await page.getByRole('button', { name: /change language/i }).click()
  await expect(page.getByRole('heading', { name: 'आमची गोष्ट' })).toBeVisible()
})

test('submits an RSVP to the API', async ({ page }) => {
  let submitted: Record<string, unknown> | undefined
  await page.route('**/api/v1/rsvps', async route => {
    submitted = route.request().postDataJSON()
    await route.fulfill({ status: 201, json: { id: 1 } })
  })
  await page.goto('/')
  await page.getByRole('button', { name: /open your invitation/i }).click()
  await page.getByLabel('Your name').fill('Test Guest')
  await page.getByLabel('Mobile number').fill('0000000000')
  await page.getByLabel('Email address').fill('test@example.invalid')
  await page.getByRole('button', { name: /send rsvp/i }).click()
  await expect(page.getByText(/your response has been received/i)).toBeVisible()
  expect(submitted?.guestName).toBe('Test Guest')
  expect(submitted?.attending).toBe(true)
})
