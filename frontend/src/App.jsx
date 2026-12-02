import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, Check, CheckCircle2, ChevronRight, Clock3, Compass, MapPin, Search, Sparkles, Users, X } from 'lucide-react';
import { getEvent, getEvents, getRegistrations, registerForEvent } from './api.js';

const categoryFor = (title = '') => /ai|llm|prompt|machine|data/i.test(title) ? 'AI' : /robot|drone/i.test(title) ? 'Robotics' : /open source|linux|kernel/i.test(title) ? 'Open Source' : 'Community';
const dateLabel = (event) => {
  const raw = event.event_date || event.date || event.starts_at || event.start_time;
  if (!raw) return 'Date to be announced';
  const date = new Date(raw);
  return Number.isNaN(date.getTime()) ? raw : new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(date);
};
const locationLabel = (event) => event.location || event.venue || event.room || 'Campus location to be announced';
const seatsLeft = (event) => Number.isFinite(event.seats_left) ? event.seats_left : Number.isFinite(event.capacity) ? event.capacity : null;

function Header() {
  return <header className="topbar"><div className="topbar-inner">
    <Link className="brand" to="/"><span className="brand-mark"><Compass size={19} strokeWidth={2.4} /></span><span>Campus<span className="brand-light">Connect</span></span></Link>
    <nav className="main-nav" aria-label="Main navigation"><NavLink to="/" end>Explore Events</NavLink><NavLink to="/registrations">My Registrations</NavLink></nav>
    <div className="profile"><span className="avatar">S</span><span>Student account</span><span className="online-dot" /></div>
  </div></header>;
}

function Notice({ notice, onClose }) {
  if (!notice) return null;
  return <div className={`notice ${notice.type}`} role="status"><span className="notice-icon">{notice.type === 'success' ? <CheckCircle2 size={19} /> : <X size={19} />}</span><span>{notice.text}</span><button aria-label="Dismiss message" onClick={onClose}><X size={17} /></button></div>;
}

function EventCard({ event }) {
  const category = categoryFor(event.title);
  const available = Number.isFinite(event.seats_left) ? event.seats_left : null;
  const seatLabel = available !== null
    ? `${available} ${available === 1 ? 'seat' : 'seats'} left`
    : Number.isFinite(event.capacity) ? `${event.capacity} spots total` : null;
  const slugColor = { AI: 'lilac', Robotics: 'mint', 'Open Source': 'peach', Community: 'blue' }[category];
  return <article className="event-card">
    <div className={`card-art art-${slugColor}`} aria-hidden="true"><span className="art-orbit orbit-one"/><span className="art-orbit orbit-two"/><span className="art-core"><Sparkles size={30} /></span><span className="art-number">CC / {category.toUpperCase()}</span></div>
    <div className="card-content"><div className="card-topline"><span className={`category-tag tag-${slugColor}`}>{category}</span>{seatLabel && <span className={`seat-count ${available !== null && available <= 5 ? 'few-seats' : ''}`}>{seatLabel}</span>}</div>
      <h2>{event.title}</h2><div className="card-meta"><span><CalendarDays size={15}/>{dateLabel(event)}</span><span><MapPin size={15}/>{locationLabel(event)}</span></div>
    </div><Link className="card-link" to={`/events/${event.id}`}>View details <ArrowRight size={16}/></Link>
  </article>;
}

function Explore({ setNotice }) {
  const [events, setEvents] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  const [query, setQuery] = useState(''); const [category, setCategory] = useState('All');
  useEffect(() => { let active = true; getEvents().then((data) => { if (active) setEvents(data || []); }).catch((e) => { if (active) setError(e.message); }).finally(() => { if (active) setLoading(false); }); return () => { active = false; }; }, []);
  const visible = useMemo(() => events.filter((event) => (category === 'All' || categoryFor(event.title) === category) && event.title.toLowerCase().includes(query.trim().toLowerCase())), [events, category, query]);
  const categories = ['All', 'AI', 'Robotics', 'Open Source', 'Community'];
  return <main className="page-shell">
    <section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot"/> YOUR CAMPUS, IN MOTION</div><h1>Find your <span>next thing.</span></h1><p>Make room for new ideas, good people, and the experiences that stay with you.</p></div><div className="hero-note"><span className="note-icon"><Sparkles size={18}/></span><div><strong>Something happening?</strong><span>Your people are already there.</span></div></div><div className="hero-decoration" aria-hidden="true"><div className="deco-sun"/><span className="deco-star">✳</span><span className="deco-spark">✦</span></div></section>
    <section className="explore-section"><div className="section-heading"><div><div className="eyebrow muted">THE CAMPUS CALENDAR</div><h2>Explore events</h2></div><span className="event-total">{events.length} {events.length === 1 ? 'event' : 'events'} to explore</span></div>
      <div className="toolbar"><label className="search-box"><Search size={18}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search events, topics, places..." aria-label="Search events"/>{query && <button aria-label="Clear search" onClick={() => setQuery('')}><X size={16}/></button>}</label><div className="filter-list" aria-label="Filter by category">{categories.map((item) => <button key={item} className={`filter-chip ${category === item ? 'selected' : ''}`} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div></div>
      {loading ? <div className="loading-grid">{[1,2,3].map((item) => <div className="skeleton" key={item}/>)}</div> : error ? <div className="state-panel"><span className="state-icon warning"><X size={22}/></span><h3>We couldn't load events</h3><p>{error}. Check that the CampusConnect backend is running, then try again.</p><button className="button secondary" onClick={() => location.reload()}>Try again</button></div> : visible.length ? <div className="event-grid">{visible.map((event) => <EventCard key={event.id} event={event}/>)}</div> : <div className="state-panel"><span className="state-icon"><Search size={22}/></span><h3>No events found</h3><p>Try another search or choose a different category.</p><button className="button secondary" onClick={() => { setQuery(''); setCategory('All'); }}>Clear filters</button></div>}
    </section>
    <footer className="site-footer"><span>CampusConnect <span className="footer-dot">·</span> Find your people.</span><span>Made for campus life</span></footer>
  </main>;
}

function EventDetails({ setNotice }) {
  const { id } = useParams(); const navigate = useNavigate(); const [event, setEvent] = useState(null); const [loading, setLoading] = useState(true); const [error, setError] = useState(''); const [submitting, setSubmitting] = useState(false); const [registered, setRegistered] = useState(false);
  useEffect(() => { let active = true; getEvent(id).then((data) => { if (active) setEvent(data); }).catch((e) => { if (active) setError(e.message); }).finally(() => { if (active) setLoading(false); }); return () => { active = false; }; }, [id]);
  const submit = async () => { setSubmitting(true); try { await registerForEvent(id); setRegistered(true); setNotice({ type: 'success', text: `You're registered for ${event.title}.` }); } catch (e) { const duplicate = e.status === 409 && /duplicate/i.test(e.message); if (duplicate) { setRegistered(true); setNotice({ type: 'success', text: 'You’re already registered for this event.' }); } else { setNotice({ type: 'error', text: e.message === 'EVENT_FULL' ? 'This event is full.' : e.message }); } } finally { setSubmitting(false); } };
  if (loading) return <main className="page-shell detail-wrap"><div className="skeleton detail-skeleton"/></main>;
  if (error || !event) return <main className="page-shell detail-wrap"><Link to="/" className="back-link"><ArrowLeft size={16}/> All events</Link><div className="state-panel"><h3>Event unavailable</h3><p>{error || 'This event could not be found.'}</p><Link className="button secondary" to="/">Back to events</Link></div></main>;
  const count = seatsLeft(event); const closed = event.status !== 'open' || count === 0;
  return <main className="page-shell detail-wrap"><Link to="/" className="back-link"><ArrowLeft size={16}/> All events</Link><div className="breadcrumbs"><Link to="/">Explore events</Link><ChevronRight size={14}/><span>{event.title}</span></div>
    <section className="detail-layout"><article className="detail-main"><div className={`detail-art art-${{ AI:'lilac', Robotics:'mint', 'Open Source':'peach', Community:'blue' }[categoryFor(event.title)]}`}><span className="detail-art-label">CAMPUSCONNECT / EVENT {String(id).slice(0, 6).toUpperCase()}</span><span className="detail-art-shape"><Sparkles size={55}/></span></div><div className="detail-copy"><span className="category-tag tag-lilac">{categoryFor(event.title)}</span><h1>{event.title}</h1><p className="detail-description">{event.description || 'Meet curious minds from across campus. Learn something new, share what you know, and make an idea happen together.'}</p><div className="detail-facts"><div><span className="fact-icon"><CalendarDays size={19}/></span><span><small>DATE</small><strong>{dateLabel(event)}</strong></span></div>{(event.start_time || event.time) && <div><span className="fact-icon"><Clock3 size={19}/></span><span><small>TIME</small><strong>{event.start_time || event.time}</strong></span></div>}<div><span className="fact-icon"><MapPin size={19}/></span><span><small>LOCATION</small><strong>{locationLabel(event)}</strong></span></div><div><span className="fact-icon"><Users size={19}/></span><span><small>CAPACITY</small><strong>{event.capacity ?? '—'} people</strong></span></div></div></div></article>
      <aside className="register-card"><div className="register-kicker"><span className="live-dot"/> REGISTRATION</div><h2>Save your spot.</h2><p>Bring your curiosity. We’ll see you there.</p><div className="availability"><span className="availability-track"><span style={{width: `${event.capacity ? Math.min(100, Math.max(0, ((event.capacity - (count ?? event.capacity)) / event.capacity) * 100)) : 0}%`}}/></span><span>{count === null ? 'Seats available' : `${count} ${count === 1 ? 'seat' : 'seats'} left`}</span></div><button className={`button primary register-button ${registered ? 'confirmed' : ''}`} disabled={submitting || (closed && !registered)} onClick={registered ? () => navigate('/registrations') : submit}>{submitting ? 'Saving your spot…' : registered ? <><Check size={17}/> View my registrations</> : closed ? 'Registration closed' : <>Register for event <ArrowRight size={17}/></>}</button><div className="register-foot"><CheckCircle2 size={15}/> Free to attend · Student account</div></aside>
    </section><footer className="site-footer"><span>CampusConnect <span className="footer-dot">·</span> Find your people.</span><span>Made for campus life</span></footer></main>;
}

function MyRegistrations() {
  const [registrations, setRegistrations] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  useEffect(() => { let active = true; getRegistrations().then((data) => { if (active) setRegistrations(data || []); }).catch((e) => { if (active) setError(e.message); }).finally(() => { if (active) setLoading(false); }); return () => { active = false; }; }, []);
  return <main className="page-shell registrations-page"><div className="eyebrow muted">YOUR CAMPUS PLANS</div><h1>My registrations<span className="title-period">.</span></h1><p className="registration-intro">The things you’re looking forward to.</p>
    {loading ? <div className="registration-skeleton skeleton"/> : error ? <div className="state-panel"><h3>We couldn't load your registrations</h3><p>{error}</p><button className="button secondary" onClick={() => location.reload()}>Try again</button></div> : registrations.length ? <div className="registration-list">{registrations.map((item) => { const event = item.events || {}; return <Link className="registration-row" to={`/events/${event.id}`} key={item.id}><span className="registration-date"><CalendarDays size={19}/></span><span className="registration-info"><strong>{event.title || 'Campus event'}</strong><span>{dateLabel(event)} <i>·</i> {locationLabel(event)}</span></span><span className="registered-badge"><CheckCircle2 size={15}/> Registered</span><ArrowRight className="row-arrow" size={17}/></Link>; })}</div> : <div className="empty-registrations"><span className="state-icon"><CalendarDays size={22}/></span><h2>Your calendar is wide open.</h2><p>Find an event that sounds like you and save your spot.</p><Link className="button primary" to="/">Explore events <ArrowRight size={16}/></Link></div>}
    <footer className="site-footer"><span>CampusConnect <span className="footer-dot">·</span> Find your people.</span><span>Made for campus life</span></footer></main>;
}

export default function App() {
  const [notice, setNotice] = useState(null);
  return <><Header/><Notice notice={notice} onClose={() => setNotice(null)}/><Routes><Route path="/" element={<Explore setNotice={setNotice}/>}/><Route path="/events/:id" element={<EventDetails setNotice={setNotice}/>}/><Route path="/registrations" element={<MyRegistrations/>}/><Route path="*" element={<main className="page-shell state-panel"><h1>Page not found</h1><Link className="button primary" to="/">Explore events</Link></main>}/></Routes></>;
}
