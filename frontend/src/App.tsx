import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Clock3, Copy, Heart, Languages, MapPin, Menu, Music2, Pause, Play, QrCode, Send, Sparkles, X } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { api, type AdminDashboard, type AdminRsvp, type AdminWish } from './api'
import { fallbackEvents, fallbackWedding, type WeddingDetails, type WeddingEvent, type Wish } from './types'

type Language = 'en' | 'mr'
const partySizes = Array.from({ length: 10 }, (_, index) => index + 1)
const copy = {
  en: {
    invite: 'A celebration of love', open: 'Open your invitation', welcome: 'With the blessings of our families', story: 'Our story', events: 'Wedding celebrations', gallery: 'Little moments, forever memories', venue: 'Come celebrate with us', rsvp: 'Save your seat', wishes: 'Leave us a wish', send: 'Send RSVP', attending: 'Joyfully accepts', decline: 'Regretfully declines', guestName: 'Your name', email: 'Email address', phone: 'Mobile number', guests: 'Number of guests', message: 'A note for the couple (optional)', success: 'Thank you! Your response has been received.', wishName: 'Your name', wishMessage: 'Write a heartfelt wish…', submitWish: 'Share your wish', wishSuccess: 'Your wish is with us and will appear after review.', directions: 'Get directions', share: 'Share invitation', copied: 'Link copied', music: 'Play celebration music', pause: 'Pause music', allWelcome: 'With love', selectEvent: 'Which celebrations will you join?', gatePrompt: 'YOU ARE CORDIALLY INVITED', gateHint: 'An invitation from our families, with love', openLabel: 'Open your invitation', openMenu: 'Open navigation menu', closeMenu: 'Close navigation menu', explore: 'Explore the celebrations', scroll: 'SCROLL TO DISCOVER', chapter: 'A NEW CHAPTER BEGINS', familyTitle: 'Our families invite you to share in our joy', familyBody: 'Two homes become one, a hundred blessings gather, and a lifetime begins. Your presence will make our celebration complete.', coupleTitle: 'Meet the couple', coupleKicker: 'TWO HEARTS, TWO HOMES', coupleBody: 'Grateful for the people and stories that brought us here.', brideRole: 'THE BRIDE', groomRole: 'THE GROOM', storyBody: 'From a hello to a lifetime of hellos.', eventsBody: 'Come for one, come for all. We cannot wait to see you.', galleryBody: 'Tap a photograph to see it a little closer.', venueCity: 'CITY, STATE', rsvpBody: 'Please reply by the date on your invitation. We look forward to celebrating together.', rsvpQuestion: 'Will you be joining us?', wishBody: 'Leave a little love for our new beginning.', shareHeading: 'Good things are better shared.', shareBody: 'Send this invitation to someone who should celebrate with us.', qrLabel: 'SCAN TO OPEN', footerMark: 'MADE WITH LOVE', haldi: 'Haldi', mehendi: 'Mehendi', sangeet: 'Sangeet', wedding: 'Wedding Ceremony', reception: 'Reception', haldiDesc: 'A morning of marigolds, music, and joyful blessings.', mehendiDesc: 'An afternoon of intricate henna, marigolds, and family stories.', sangeetDesc: 'Family performances, joyful music, and a dance floor for everyone.', weddingDesc: 'Join us as we begin our forever with the blessings of our families.', receptionDesc: 'Dinner, music, and one more evening together.', dressYellow: 'Yellow and sunshine', dressGreen: 'Green and festive', dressFestive: 'Festive Indian attire', dressTraditional: 'Traditional Maharashtrian', dressFormal: 'Formal festive', storyTitle1: 'First memory', storyTitle2: 'A favourite moment', storyTitle3: 'A new chapter', storyDescription1: 'Add a short story here.', storyDescription2: 'Add a short story here.', storyDescription3: 'Add a short story here.',
  },
  mr: {
    invite: 'प्रेमाचा मंगल सोहळा', open: 'आमंत्रण उघडा', welcome: 'कुटुंबीयांच्या आशीर्वादाने', story: 'आमची गोष्ट', events: 'लग्नसोहळे', gallery: 'आठवणींचे सुंदर क्षण', venue: 'आपण नक्की या', rsvp: 'आपली उपस्थिती कळवा', wishes: 'शुभेच्छा द्या', send: 'उत्तर पाठवा', attending: 'आनंदाने येणार', decline: 'येणे शक्य होणार नाही', guestName: 'आपले नाव', email: 'ईमेल पत्ता', phone: 'मोबाईल क्रमांक', guests: 'पाहुण्यांची संख्या', message: 'जोडप्यासाठी संदेश (ऐच्छिक)', success: 'धन्यवाद! आपले उत्तर मिळाले.', wishName: 'आपले नाव', wishMessage: 'मनापासून शुभेच्छा लिहा…', submitWish: 'शुभेच्छा पाठवा', wishSuccess: 'आपल्या शुभेच्छा तपासणीनंतर दिसतील.', directions: 'मार्ग पहा', share: 'आमंत्रण शेअर करा', copied: 'लिंक कॉपी झाली', music: 'संगीत सुरू करा', pause: 'संगीत थांबवा', allWelcome: 'प्रेमाने', selectEvent: 'आपण कोणत्या कार्यक्रमांना येणार?', gatePrompt: 'आपणास सस्नेह निमंत्रण', gateHint: 'आमच्या कुटुंबांकडून प्रेमपूर्वक आमंत्रण', openLabel: 'आमंत्रण उघडा', openMenu: 'नेव्हिगेशन मेनू उघडा', closeMenu: 'नेव्हिगेशन मेनू बंद करा', explore: 'सोहळ्यांची माहिती पहा', scroll: 'पुढे पाहण्यासाठी स्क्रोल करा', chapter: 'एका नव्या प्रवासाची सुरुवात', familyTitle: 'आमचा आनंद साजरा करण्यासाठी या', familyBody: 'दोन कुटुंबे एकत्र येत आहेत. आपल्या उपस्थितीने आमचा आनंद द्विगुणित होईल.', coupleTitle: 'आमची जोडी', coupleKicker: 'दोन मने, दोन कुटुंबे', coupleBody: 'आम्हाला इथवर आणणाऱ्या माणसांबद्दल आणि आठवणींबद्दल कृतज्ञ.', brideRole: 'नवरी', groomRole: 'नवरदेव', storyBody: 'एका भेटीपासून आयुष्यभराच्या सोबतीपर्यंत.', eventsBody: 'एका कार्यक्रमाला या किंवा सर्वांना — आम्ही आतुरतेने वाट पाहत आहोत.', galleryBody: 'छायाचित्र मोठे पाहण्यासाठी त्यावर टॅप करा.', venueCity: 'शहर, राज्य', rsvpBody: 'कृपया आमंत्रणात दिलेल्या तारखेपर्यंत उत्तर कळवा. आपणास भेटण्यास आम्ही उत्सुक आहोत.', rsvpQuestion: 'आपण येणार आहात का?', wishBody: 'आमच्या नव्या सुरुवातीसाठी शुभेच्छा द्या.', shareHeading: 'आनंद वाटल्याने वाढतो.', shareBody: 'हा सोहळा साजरा करण्यासाठी आपल्या आप्तेष्टांना आमंत्रण पाठवा.', qrLabel: 'उघडण्यासाठी स्कॅन करा', footerMark: 'प्रेमाने सजवले', haldi: 'हळद', mehendi: 'मेहंदी', sangeet: 'संगीत', wedding: 'विवाह सोहळा', reception: 'स्वागत समारंभ', haldiDesc: 'झेंडू, संगीत आणि आनंदी आशीर्वादांनी भरलेली सकाळ.', mehendiDesc: 'मेहंदी, झेंडू आणि कुटुंबीयांच्या गप्पांनी रंगलेली दुपार.', sangeetDesc: 'कुटुंबीयांची सादरीकरणे, संगीत आणि नृत्याने भरलेली संध्याकाळ.', weddingDesc: 'कुटुंबीयांच्या आशीर्वादाने आम्ही नव्या आयुष्याची सुरुवात करतो.', receptionDesc: 'रात्रीचे जेवण, संगीत आणि एकत्र घालवलेली सुंदर संध्याकाळ.', dressYellow: 'पिवळे आणि आनंदी रंग', dressGreen: 'हिरवे आणि उत्सवी पोशाख', dressFestive: 'उत्सवी भारतीय पोशाख', dressTraditional: 'पारंपरिक मराठमोळा पोशाख', dressFormal: 'औपचारिक उत्सवी पोशाख', storyTitle1: 'पहिली आठवण', storyTitle2: 'आवडता क्षण', storyTitle3: 'नवी सुरुवात', storyDescription1: 'येथे एक छोटी गोष्ट लिहा.', storyDescription2: 'येथे एक छोटी गोष्ट लिहा.', storyDescription3: 'येथे एक छोटी गोष्ट लिहा.',
  },
}

const dateLabel = (date: string, language: Language, options?: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(language === 'mr' ? 'mr-IN' : 'en-IN', options ?? { dateStyle: 'long' }).format(new Date(date))

function Countdown({ date, language }: { date: string; language: Language }) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(timer) }, [])
  const distance = Math.max(0, new Date(date).getTime() - now)
  const values = [Math.floor(distance / 86400000), Math.floor(distance / 3600000) % 24, Math.floor(distance / 60000) % 60, Math.floor(distance / 1000) % 60]
  const labels = language === 'mr' ? ['दिवस', 'तास', 'मिनिटे', 'सेकंद'] : ['days', 'hours', 'minutes', 'seconds']
  return <div className="countdown" aria-label="Countdown to the wedding">{values.map((value, index) => <div className="count-unit" key={labels[index]}><strong>{String(value).padStart(2, '0')}</strong><span>{labels[index]}</span></div>)}</div>
}

function Invitation({ onOpen, reduced, wedding, language }: { onOpen: () => void; reduced: boolean; wedding: WeddingDetails; language: Language }) {
  const t = copy[language]
  return <motion.div className="gate" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: reduced ? 0 : 0.8 }}>
    <div className="gate-flower flower-a">✿</div><div className="gate-flower flower-b">❋</div>
    <div className="gate-card"><div className="crest">{wedding.brideName.charAt(0)} <span>&</span> {wedding.groomName.charAt(0)}</div><p className="eyebrow">{t.gatePrompt}</p><p className="gate-label">{t.invite}</p><h1>{wedding.brideName} <i>&</i> {wedding.groomName}</h1><p className="gate-date">{dateLabel(wedding.date, language, { day: '2-digit', month: 'short', year: 'numeric' })} <span>✦</span> {wedding.city}</p><button className="button button-gold" onClick={onOpen}>{t.openLabel} <ArrowDown size={16} /></button><p className="gate-hint">{t.gateHint}</p></div>
  </motion.div>
}

function AdminApp() {
  const [token, setToken] = useState(() => sessionStorage.getItem('wedinvite-admin-token') ?? '')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [dashboard, setDashboard] = useState<AdminDashboard | null>(null)
  const [wishes, setWishes] = useState<AdminWish[]>([])
  const [rsvps, setRsvps] = useState<AdminRsvp[]>([])
  const [loading, setLoading] = useState(false)
  async function load(current: string) {
    setLoading(true); setError('')
    try { const [d, w, guests] = await Promise.all([api.dashboard(current), api.adminWishes(current), api.adminRsvps(current)]); setDashboard(d); setWishes(w); setRsvps(guests) }
    catch (e) { setError(e instanceof Error ? e.message : 'Could not load admin data.'); setToken(''); sessionStorage.removeItem('wedinvite-admin-token') }
    finally { setLoading(false) }
  }
  useEffect(() => { if (token) void load(token) }, [token])
  async function login(e: FormEvent) {
    e.preventDefault(); setError('')
    try { const result = await api.adminLogin({ username, password }); sessionStorage.setItem('wedinvite-admin-token', result.token); setToken(result.token); setPassword('') }
    catch (e) { setError(e instanceof Error ? e.message : 'Sign in failed.') }
  }
  async function moderate(id: number, approved: boolean) {
    if (!token) return
    try { await api.moderateWish(token, id, approved); setWishes(await api.adminWishes(token)) }
    catch (e) { setError(e instanceof Error ? e.message : 'Update failed.') }
  }
  async function setAttendance(rsvp: AdminRsvp, attending: boolean) {
    if (!token) return
    try { await api.updateRsvp(token, rsvp, attending); setRsvps(await api.adminRsvps(token)); setDashboard(await api.dashboard(token)) }
    catch (e) { setError(e instanceof Error ? e.message : 'RSVP update failed.') }
  }
  async function exportCsv() {
    if (!token) return
    try {
      const response = await api.exportGuests(token)
      if (!response.ok) { setError('CSV export failed. Please try again.'); return }
      const href = URL.createObjectURL(await response.blob()); const link = document.createElement('a'); link.href = href; link.download = 'wedinvite-rsvps.csv'; link.click(); URL.revokeObjectURL(href)
    } catch {
      setError('CSV export failed. Please try again.')
    }
  }
  if (!token) return
    const response = await api.exportGuests(token)
    if (!response.ok) { setError('CSV export failed.'); return }
    const href = URL.createObjectURL(await response.blob()); const link = document.createElement('a'); link.href = href; link.download = 'wedinvite-rsvps.csv'; link.click(); URL.revokeObjectURL(href)
  }
  if (!token) return <main className="admin-shell"><a href="/" className="admin-back">← Back to invitation</a><form className="admin-login" onSubmit={login}><span className="eyebrow">WEDINVITE · PRIVATE</span><h1>Welcome back</h1><p>Sign in to manage guest responses and wishes.</p><label>Username<input autoComplete="username" required value={username} onChange={e => setUsername(e.target.value)} /></label><label>Password<input type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-maroon" type="submit">Sign in</button></form></main>
  return <main className="admin-shell"><header className="admin-header"><div><span className="eyebrow">WEDINVITE · PRIVATE</span><h1>Guest dashboard</h1></div><div className="admin-actions"><button className="button button-outline" onClick={() => void exportCsv()}>Export guest CSV</button><button className="text-button" onClick={() => { sessionStorage.removeItem('wedinvite-admin-token'); setToken(''); setDashboard(null) }}>Sign out</button></div></header>{error && <p className="form-error" role="alert">{error}</p>}{loading && <p>Loading dashboard…</p>}{dashboard && <><section className="stat-grid">{[['RSVPs', dashboard!.totalRsvps], ['Accepted RSVPs', dashboard!.acceptedRsvps], ['Declined', dashboard!.declinedRsvps], ['Expected attendees', dashboard!.expectedAttendees]].map(([name, value]) => <article className="stat-card" key={name}><span>{name}</span><strong>{value}</strong></article>)}</section><section className="admin-panel"><h2>Event attendance</h2>{dashboard!.eventAttendance.map(item => <p className="attendance-row" key={item.eventName}><span>{item.eventName}</span><strong>{item.attendees}</strong></p>)}</section><section className="admin-panel"><h2>Wedding wishes</h2>{wishes.length === 0 && <p>No wishes have been submitted yet.</p>}{wishes.map(w => <article className="admin-wish" key={w.id}><div><strong>{w.guestName}</strong><p>{w.message}</p><small>{w.approved ? 'Approved' : 'Awaiting review'}</small></div><div className="admin-actions">{!w.approved && <button className="button button-maroon" onClick={() => void moderate(w.id, true)}>Approve</button>}<button className="button button-outline" onClick={() => void moderate(w.id, false)}>{w.approved ? 'Hide' : 'Keep hidden'}</button></div></article>)}</section></>}</main>
  return <main className="admin-shell"><header className="admin-header"><div><span className="eyebrow">WEDINVITE · PRIVATE</span><h1>Guest dashboard</h1></div><div className="admin-actions"><button className="button button-outline" onClick={() => void exportCsv()}>Export guest CSV</button><button className="text-button" onClick={() => { sessionStorage.removeItem('wedinvite-admin-token'); setToken(''); setDashboard(null) }}>Sign out</button></div></header>{error && <p className="form-error" role="alert">{error}</p>}{loading && <p>Loading dashboard…</p>}{dashboard && <><section className="stat-grid">{[['RSVPs', dashboard!.totalRsvps], ['Accepted RSVPs', dashboard!.acceptedRsvps], ['Declined', dashboard!.declinedRsvps], ['Expected attendees', dashboard!.expectedAttendees]].map(([name, value]) => <article className="stat-card" key={name}><span>{name}</span><strong>{value}</strong></article>)}</section><section className="admin-panel"><h2>Event attendance</h2>{dashboard!.eventAttendance.map(item => <p className="attendance-row" key={item.eventName}><span>{item.eventName}</span><strong>{item.attendees}</strong></p>)}</section><section className="admin-panel"><h2>Guest list</h2>{rsvps.length === 0 && <p>No guest responses yet.</p>}{rsvps.map(rsvp => <article className="admin-wish guest-row" key={rsvp.id}><div><strong>{rsvp.guestName}</strong><p>{rsvp.email || rsvp.phone} · {rsvp.attending ? `${rsvp.partySize} attending` : 'Declined'}</p><small>{new Date(rsvp.submittedAt).toLocaleDateString()}</small></div><button className="button button-outline" onClick={() => void setAttendance(rsvp, !rsvp.attending)}>{rsvp.attending ? 'Mark declined' : 'Mark attending'}</button></article>)}</section><section className="admin-panel"><h2>Wedding wishes</h2>{wishes.length === 0 && <p>No wishes have been submitted yet.</p>}{wishes.map(w => <article className="admin-wish" key={w.id}><div><strong>{w.guestName}</strong><p>{w.message}</p><small>{w.approved ? 'Approved' : 'Awaiting review'}</small></div><div className="admin-actions">{!w.approved && <button className="button button-maroon" onClick={() => void moderate(w.id, true)}>Approve</button>}<button className="button button-outline" onClick={() => void moderate(w.id, false)}>{w.approved ? 'Hide' : 'Keep hidden'}</button></div></article>)}</section></>}</main>
}

function PublicApp() {
  const reduced = useReducedMotion() ?? false
  const [opened, setOpened] = useState(false)
  const [language, setLanguage] = useState<Language>('en')
  const [wedding, setWedding] = useState<WeddingDetails>(fallbackWedding)
  const [events, setEvents] = useState<WeddingEvent[]>(fallbackEvents)
  const [wishes, setWishes] = useState<Wish[]>([])
  const [apiOffline, setApiOffline] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])
  const [rsvpState, setRsvpState] = useState('')
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false)
  const [wishState, setWishState] = useState('')
  const [wishSubmitting, setWishSubmitting] = useState(false)
  const [attendance, setAttendance] = useState<'yes' | 'no'>('yes')
  const [selectedEvents, setSelectedEvents] = useState<number[]>([])
  const [galleryImage, setGalleryImage] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [musicOn, setMusicOn] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)
  const rsvpSubmittingRef = useRef(false)
  const wishSubmittingRef = useRef(false)
  const t = copy[language]
  useEffect(() => {
    document.documentElement.lang = language
  }, [language])
  useEffect(() => {
    let alive = true
    Promise.all([api.wedding(), api.events(), api.wishes()]).then(([w, e, approved]) => { if (alive) { setWedding(w); setEvents(e); setWishes(approved); setApiOffline(false) } }).catch(() => { if (alive) setApiOffline(true) })
    return () => { alive = false }
  }, [])
  async function submitRsvp(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (rsvpSubmittingRef.current) return
    rsvpSubmittingRef.current = true
    setRsvpSubmitting(true)
    setRsvpState('')
    const formElement = e.currentTarget
    const form = new FormData(formElement)
    try {
      await api.rsvp({ guestName: form.get('guestName'), email: form.get('email'), phone: form.get('phone'), attending: attendance === 'yes', partySize: attendance === 'yes' ? Number(form.get('partySize')) : 0, eventsAttending: attendance === 'yes' ? selectedEvents : [], message: form.get('message') })
      setRsvpState('success'); formElement.reset(); setSelectedEvents([])
    } catch (error) { setRsvpState(error instanceof Error ? error.message : 'Please try again later.') }
    finally { rsvpSubmittingRef.current = false; setRsvpSubmitting(false) }
  }
  async function submitWish(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (wishSubmittingRef.current) return
    wishSubmittingRef.current = true
    setWishSubmitting(true)
    setWishState('')
    const formElement = e.currentTarget
    const form = new FormData(formElement)
    try { await api.wish({ guestName: form.get('wishName'), message: form.get('wishMessage') }); setWishState('success'); formElement.reset() }
    catch (error) { setWishState(error instanceof Error ? error.message : 'Please try again later.') }
    finally { wishSubmittingRef.current = false; setWishSubmitting(false) }
  }
  async function share() {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); window.setTimeout(() => setCopied(false), 2200) }
    catch { window.prompt('Copy your invitation link', window.location.href) }
  }
  async function toggleMusic() {
    const audio = audioRef.current
    if (!audio || !wedding.musicUrl) return
    if (musicOn) { audio.pause(); setMusicOn(false); return }
    try { await audio.play(); setMusicOn(true) } catch { setMusicOn(false) }
  }
  if (window.location.pathname === '/admin') return <AdminApp />
  return <>
    <AnimatePresence>{!opened && <Invitation onOpen={() => setOpened(true)} reduced={reduced} wedding={wedding} language={language} />}</AnimatePresence>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    {apiOffline && <div className="api-notice" role="status">Preview mode · start the backend to enable RSVP submissions and guest wishes.</div>}
    <header className="site-header"><a className="brand" href="#home" aria-label="WedInvite home">{wedding.brideName.charAt(0)}<span>&</span>{wedding.groomName.charAt(0)} <small>{dateLabel(wedding.date, language, { day: '2-digit', month: 'short', year: '2-digit' })}</small></a><button className="mobile-menu" aria-label={menuOpen ? t.closeMenu : t.openMenu} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button><nav id="primary-navigation" className={menuOpen ? 'nav-links nav-open' : 'nav-links'}><a href="#story" onClick={() => setMenuOpen(false)}>{t.story}</a><a href="#events" onClick={() => setMenuOpen(false)}>{t.events}</a><a href="#gallery" onClick={() => setMenuOpen(false)}>{t.gallery}</a><a href="#rsvp" className="nav-rsvp" onClick={() => setMenuOpen(false)}>RSVP <ArrowUpRight size={14} /></a><button className="language-button" onClick={() => setLanguage(language === 'en' ? 'mr' : 'en')} aria-label="Change language"><Languages size={16} /> {language === 'en' ? 'मराठी' : 'English'}</button></nav></header>
    <main id="main-content" tabIndex={-1}>
      <section className="hero" id="home" style={{ backgroundImage: 'url(' + JSON.stringify(wedding.coverPhotoUrl) + ')' }}><div className="hero-wash"/><div className="hero-content"><motion.span className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={opened ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.25 }}>✦ &nbsp; {t.welcome} &nbsp; ✦</motion.span><p className="hero-intro">{t.invite}</p><h1>{wedding.brideName}<span>&</span>{wedding.groomName}</h1><p className="hero-message">{wedding.welcomeMessage}</p><div className="hero-date"><span>{dateLabel(wedding.date, language, { day: '2-digit', month: 'long', year: 'numeric' })}</span><i/> <span>{wedding.city}</span></div><a href="#events" className="button button-gold">Explore the celebrations <ArrowDown size={15}/></a><div className="hero-scroll">SCROLL TO DISCOVER <ChevronDown size={14}/></div></div><div className="hero-side-note">A NEW CHAPTER BEGINS · {new Date(wedding.date).getFullYear()}</div></section>
      <section className="countdown-section"><div className="section-kicker">THE DAY WE SAY “I DO”</div><Countdown date={wedding.date} language={language}/><p>Until we celebrate together</p></section>
      <section className="intro-section section-pad"><div className="intro-ornament">❋</div><p className="section-kicker">WITH FULL HEARTS</p><h2>Our families invite you<br/>to share in our joy</h2><p className="body-copy">Two homes become one, a hundred blessings gather, and a lifetime begins. Your presence will make our celebration complete.</p><div className="family-line"><span>{wedding.brideFamily}</span><i>✦</i><span>{wedding.groomFamily}</span></div></section>
      <section className="couple-section section-pad"><div className="section-head"><p className="section-kicker">TWO HEARTS, TWO HOMES</p><h2>Meet the couple</h2><p>Grateful for the people and stories that brought us here.</p></div><div className="couple-grid"><article className="couple-card"><div className="couple-photo bride-photo" role="img" aria-label={'Placeholder photograph for ' + wedding.brideName} style={{ backgroundImage: 'url(' + JSON.stringify(wedding.bridePhotoUrl) + ')' }}/><p className="section-kicker">THE BRIDE</p><h3>{wedding.brideName}</h3><p>{wedding.brideIntro}</p><small>{wedding.brideFamily.toUpperCase()}</small></article><article className="couple-card"><div className="couple-photo groom-photo" role="img" aria-label={'Placeholder photograph for ' + wedding.groomName} style={{ backgroundImage: 'url(' + JSON.stringify(wedding.groomPhotoUrl) + ')' }}/><p className="section-kicker">THE GROOM</p><h3>{wedding.groomName}</h3><p>{wedding.groomIntro}</p><small>{wedding.groomFamily.toUpperCase()}</small></article></div></section>
      <section className="story-section section-pad" id="story"><div className="section-head"><p className="section-kicker">A LITTLE BIT OF US</p><h2>{t.story}</h2><p>From a hello to a lifetime of hellos.</p></div><div className="story-timeline">{(wedding.story ?? fallbackWedding.story).map((item, index) => <motion.article className={`story-item ${index % 2 ? 'story-right' : ''}`} key={`${item.year}-${item.title}`} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: reduced ? 0 : 0.55 }}><span className="story-year">{item.year}</span><div className="story-dot"/><div className="story-card"><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.description}</p></div></motion.article>)}</div></section>
      <section className="events-section section-pad" id="events"><div className="section-head"><p className="section-kicker">SAVE THESE MOMENTS</p><h2>{t.events}</h2><p>Come for one, come for all. We cannot wait to see you.</p></div><div className="event-grid">{events.map((event, index) => <article className="event-card" key={event.id}><div className="event-number">0{index + 1}<span> / 0{events.length}</span></div><div className="event-icon">{index === 0 ? '❋' : index === 1 ? '♫' : index === 2 ? '✦' : '♡'}</div><p className="event-label">{event.eventType}</p><h3>{event.title}</h3><p className="event-description">{event.description}</p><div className="event-meta"><span><Clock3 size={15}/>{dateLabel(event.startsAt, language, { weekday: 'short', day: 'numeric', month: 'short' })} · {dateLabel(event.startsAt, language, { hour: 'numeric', minute: '2-digit' })}</span><span><MapPin size={15}/>{event.venue}</span></div><div className="event-dress">DRESS CODE <span>{event.dressCode}</span></div></article>)}</div></section>
      <section className="gallery-section section-pad" id="gallery"><div className="section-head"><p className="section-kicker">A PEEK AT OUR WORLD</p><h2>{t.gallery}</h2><p>Tap a photograph to see it a little closer.</p></div><div className="gallery-grid">{(wedding.gallery?.length ? wedding.gallery : fallbackWedding.gallery).map((src, index) => <button className={`gallery-image gallery-${index + 1}`} key={src} onClick={() => setGalleryImage(src)} aria-label={`Open wedding photograph ${index + 1}`}><img src={src} alt={`Wedding celebration memory ${index + 1}`} loading="lazy"/><span>✦</span></button>)}</div></section>
      <section className="venue-section section-pad" id="venue"><div className="venue-card"><div className="venue-text"><p className="section-kicker">{wedding.city.toUpperCase()}</p><h2>{t.venue}</h2><h3>{wedding.venueName}</h3><p>{wedding.venueAddress}</p><a className="button button-maroon" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(wedding.venueName + ' ' + wedding.venueAddress)}`} target="_blank" rel="noreferrer">{t.directions}<ArrowUpRight size={15}/></a></div><div className="map-art" aria-hidden="true"><div className="map-road road-one"/><div className="map-road road-two"/><div className="map-road road-three"/><div className="map-pin"><MapPin size={26}/></div><span className="map-label">YOUR VENUE</span></div></div></section>
      <section className="rsvp-section section-pad" id="rsvp"><div className="rsvp-wrap"><div className="rsvp-heading"><span className="rsvp-heart"><Heart size={20}/></span><p className="section-kicker">A LITTLE NOTE BACK</p><h2>{t.rsvp}</h2><p>{t.rsvpBody}</p><div className="rsvp-date-chip">✦ &nbsp; {dateLabel(wedding.date, language, { day: 'numeric', month: 'long', year: 'numeric' }).toLocaleUpperCase()} &nbsp; ✦</div></div><form className="rsvp-form" onSubmit={submitRsvp}><div className="field-row"><label>{t.guestName}<input name="guestName" autoComplete="name" required maxLength={100} placeholder="e.g. Guest Name"/></label><label>{t.phone}<input name="phone" type="tel" autoComplete="tel" required maxLength={30} placeholder="0000000000"/></label></div><label>{t.email}<input name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com"/></label><fieldset className="attendance-choice"><legend>Will you be joining us?</legend><label className={attendance === 'yes' ? 'choice active' : 'choice'}><input type="radio" name="attendance" checked={attendance === 'yes'} onChange={() => setAttendance('yes')}/><span>♡</span>{t.attending}</label><label className={attendance === 'no' ? 'choice active' : 'choice'}><input type="radio" name="attendance" checked={attendance === 'no'} onChange={() => setAttendance('no')}/><span>◇</span>{t.decline}</label></fieldset>{attendance === 'yes' && <><label>{t.guests}<select name="partySize" defaultValue="1">{partySizes.map(n => <option value={n} key={n}>{n}</option>)}</select></label><fieldset className="events-choice"><legend>{t.selectEvent}</legend>{events.map(event => <label key={event.id}><input type="checkbox" checked={selectedEvents.includes(event.id)} onChange={e => setSelectedEvents(prev => e.target.checked ? [...prev, event.id] : prev.filter(id => id !== event.id))}/><span>{event.title}</span></label>)}</fieldset></>}<label>{t.message}<textarea name="message" rows={3} maxLength={500} placeholder="We would love to hear from you"/></label><button className="button button-maroon submit-button" type="submit" disabled={rsvpSubmitting} aria-busy={rsvpSubmitting}>{t.send}<Send size={15}/></button>{rsvpState && <p className={rsvpState === 'success' ? 'form-success' : 'form-error'} role="status">{rsvpState === 'success' ? <><Check size={16}/>{t.success}</> : rsvpState}</p>}</form></div></section>
      <section className="wishes-section section-pad" id="wishes"><div className="section-head"><p className="section-kicker">WORDS WE WILL KEEP</p><h2>{t.wishes}</h2><p>Leave a little love for our new beginning.</p></div><div className="wishes-layout"><form className="wish-form" onSubmit={submitWish}><label>{t.wishName}<input name="wishName" required maxLength={100} placeholder="Your name"/></label><label>{t.wishMessage}<textarea name="wishMessage" rows={4} required maxLength={500} placeholder={t.wishMessage}/></label><button className="button button-outline" type="submit" disabled={wishSubmitting} aria-busy={wishSubmitting}>{t.submitWish}<Send size={14}/></button>{wishState && <p className={wishState === 'success' ? 'form-success' : 'form-error'} role="status">{wishState === 'success' ? t.wishSuccess : wishState}</p>}</form><div className="wish-list">{wishes.length === 0 ? <div className="wish-empty"><Sparkles size={22}/><p>Your kind words will be the first pages of our new chapter.</p></div> : wishes.map(wish => <blockquote className="wish-card" key={wish.id}><span>“</span><p>{wish.message}</p><cite>— {wish.guestName}</cite></blockquote>)}</div></div></section>
      <section className="share-section"><div><p className="section-kicker">PASS THE JOY ALONG</p><h2>Good things are better shared.</h2><p>Send this invitation to someone who should celebrate with us.</p><button className="button button-gold" onClick={() => void share()}>{copied ? <><Check size={15}/>{t.copied}</> : <><Copy size={15}/>{t.share}</>}</button><a className="button button-outline share-whatsapp" href={"https://wa.me/?text=" + encodeURIComponent("You are invited to the wedding celebration of " + wedding.brideName + " & " + wedding.groomName + ": " + window.location.href)} target="_blank" rel="noreferrer">Share on WhatsApp <ArrowUpRight size={15}/></a></div><div className="qr-card"><QRCodeSVG value={window.location.href} size={112} bgColor="#fffaf3" fgColor="#5b1827" level="M" title="QR code for the wedding invitation"/><span><QrCode size={14}/> SCAN TO OPEN</span></div></section>
    </main>
      <footer className="site-footer"><div className="footer-monogram">{wedding.brideName.charAt(0)} <i>&</i> {wedding.groomName.charAt(0)}</div><p>{t.allWelcome}</p><span>MADE WITH LOVE · {wedding.city.toUpperCase()} · {new Date(wedding.date).getFullYear()}</span>{wedding.musicUrl && <><audio ref={audioRef} src={wedding.musicUrl} loop preload="none" onEnded={() => setMusicOn(false)}/><button className="music-control" aria-label={musicOn ? t.pause : t.music} onClick={() => void toggleMusic()}>{musicOn ? <Pause size={15}/> : <Play size={15}/>} <Music2 size={15}/></button></>}<a className="admin-link" href="/admin">Admin</a></footer>
    <AnimatePresence>{galleryImage && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Wedding photograph" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setGalleryImage(null)}><button className="lightbox-close" onClick={() => setGalleryImage(null)} aria-label="Close photograph"><X/></button><motion.img src={galleryImage} alt="Wedding celebration" initial={{ scale: 0.94 }} animate={{ scale: 1 }} onClick={e => e.stopPropagation()}/></motion.div>}</AnimatePresence>
  </>
}

export default function App() { return window.location.pathname === '/admin' ? <AdminApp/> : <PublicApp/> }

