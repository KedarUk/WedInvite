import type { WeddingDetails, WeddingEvent, Wish } from './types'

const base = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '')

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${base}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  })
  if (!response.ok) {
    const body = await response.json().catch(() => null)
    throw new Error(body?.message ?? `Request failed (${response.status})`)
  }
  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}

export const api = {
  wedding: () => request<WeddingDetails>('/api/v1/wedding'),
  events: () => request<WeddingEvent[]>('/api/v1/events'),
  wishes: () => request<Wish[]>('/api/v1/wishes/approved'),
  rsvp: (data: unknown) => request('/api/v1/rsvps', { method: 'POST', body: JSON.stringify(data) }),
  wish: (data: unknown) => request('/api/v1/wishes', { method: 'POST', body: JSON.stringify(data) }),
  adminLogin: (data: unknown) => request<{ token: string }>('/api/v1/admin/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  dashboard: (token: string) => request<AdminDashboard>('/api/v1/admin/dashboard', { headers: { Authorization: `Bearer ${token}` } }),
  adminWishes: (token: string) => request<AdminWish[]>('/api/v1/admin/wishes', { headers: { Authorization: `Bearer ${token}` } }),
  adminRsvps: (token: string) => request<AdminRsvp[]>('/api/v1/admin/rsvps', { headers: { Authorization: `Bearer ${token}` } }),
  updateRsvp: (token: string, rsvp: AdminRsvp, attending: boolean) => request(`/api/v1/admin/rsvps/${rsvp.id}`, {
    method: 'PATCH', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({
      guestName: rsvp.guestName, email: rsvp.email, phone: rsvp.phone, attending,
      partySize: attending ? Math.max(1, rsvp.partySize) : 0, eventsAttending: attending ? rsvp.eventsAttending : [], message: rsvp.message,
    }),
  }),
  moderateWish: (token: string, id: number, approved: boolean) => request(`/api/v1/admin/wishes/${id}/moderation`, {
    method: 'PATCH', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({ approved }),
  }),
  exportGuests: async (token: string) => fetch(`${base}/api/v1/admin/rsvps/export.csv`, { headers: { Authorization: `Bearer ${token}` } }),
}

export type AdminDashboard = {
  totalRsvps: number
  acceptedRsvps: number
  declinedRsvps: number
  expectedAttendees: number
  eventAttendance: { eventName: string; attendees: number }[]
}
export type AdminWish = Wish & { approved: boolean; createdAt: string }
export type AdminRsvp = {
  id: number; guestName: string; email: string | null; phone: string; attending: boolean;
  partySize: number; message: string | null; eventsAttending: number[]; submittedAt: string
}
