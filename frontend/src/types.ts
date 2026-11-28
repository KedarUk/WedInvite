export type WeddingDetails = {
  brideName: string
  groomName: string
  date: string
  venueName: string
  venueAddress: string
  city: string
  welcomeMessage: string
  welcomeMessageMr?: string
  musicUrl?: string
  brideFamily: string
  groomFamily: string
  brideIntro: string
  groomIntro: string
  brideIntroMr?: string
  groomIntroMr?: string
  coverPhotoUrl: string
  bridePhotoUrl: string
  groomPhotoUrl: string
  story: { year: string; title: string; description: string }[]
  gallery: string[]
}

export type WeddingEvent = {
  id: number
  title: string
  startsAt: string
  venue: string
  address: string
  description: string
  dressCode: string
  eventType: string
}

export type Wish = { id: number; guestName: string; message: string }

export const fallbackWedding: WeddingDetails = {
  brideName: 'Bride',
  groomName: 'Groom',
  date: '2099-01-02T10:30:00+05:30',
  venueName: 'Venue name',
  venueAddress: 'Venue address',
  city: 'City, State',
  welcomeMessage: 'This invitation template is ready for your details.',
  welcomeMessageMr: 'या आमंत्रण साच्यात आपले तपशील भरा.',
  brideFamily: 'Bride family',
  groomFamily: 'Groom family',
  brideIntro: 'Add a short introduction here.',
  groomIntro: 'Add a short introduction here.',
  brideIntroMr: 'येथे थोडक्यात परिचय लिहा.',
  groomIntroMr: 'येथे थोडक्यात परिचय लिहा.',
  coverPhotoUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=90',
  bridePhotoUrl: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=900&q=85',
  groomPhotoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85',
  story: [
    { year: '20XX', title: 'First memory', description: 'Add a short story here.' },
    { year: '20XX', title: 'A favourite moment', description: 'Add a short story here.' },
    { year: '20XX', title: 'A new chapter', description: 'Add a short story here.' },
  ],
  gallery: [
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85',
    'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=85',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85',
    'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1000&q=85',
  ],
}

export const fallbackEvents: WeddingEvent[] = [
  { id: 1, title: 'Haldi', startsAt: '2099-01-01T09:30:00+05:30', venue: 'Venue name', address: 'Venue address', description: 'A morning of marigolds, music, and joyful blessings.', dressCode: 'Yellow and sunshine', eventType: 'HALDI' },
  { id: 2, title: 'Mehendi', startsAt: '2099-01-01T14:00:00+05:30', venue: 'Venue name', address: 'Venue address', description: 'An afternoon of henna, music, and celebration.', dressCode: 'Green and festive', eventType: 'MEHENDI' },
  { id: 3, title: 'Sangeet', startsAt: '2099-01-01T19:00:00+05:30', venue: 'Venue name', address: 'Venue address', description: 'Enjoy music, performances, and dancing together.', dressCode: 'Festive Indian attire', eventType: 'SANGEET' },
  { id: 4, title: 'Wedding Ceremony', startsAt: '2099-01-02T10:30:00+05:30', venue: 'Venue name', address: 'Venue address', description: 'Celebrate a new beginning with family and friends.', dressCode: 'Traditional Maharashtrian', eventType: 'WEDDING' },
  { id: 5, title: 'Reception', startsAt: '2099-01-02T19:00:00+05:30', venue: 'Venue name', address: 'Venue address', description: 'Enjoy dinner, music, and a festive evening.', dressCode: 'Formal festive', eventType: 'RECEPTION' },
]
