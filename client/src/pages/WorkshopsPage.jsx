import { useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import Lightbox from '../components/Lightbox';
import { scrollToElementWithOffset } from '../components/Layout';
import { getClassifiedEvents } from '../data/events';
import { submitToServer } from '../data/apiSync';

const PAST_EVENTS = [
  { id: 1, category: 'community', src: '/assets/images/workshop-session.svg', alt: 'Community mental health circle in JP Nagar, Bengaluru', caption: 'Community Wellbeing Circle · JP Nagar, Bengaluru' },
  { id: 2, category: 'schools', src: '/assets/images/school-program.svg', alt: 'Student resilience workshop at a Bengaluru school', caption: 'Student Resilience Workshop · Educational Institution Partner' },
  { id: 3, category: 'corporate', src: '/assets/images/corporate-coaching.svg', alt: 'Corporate leadership and emotional intelligence session', caption: 'Leadership Wellbeing Offsite · Bengaluru Tech Team' },
  { id: 4, category: 'community', src: '/assets/images/workshop-session.svg', alt: 'Mindful parenting interactive seminar', caption: 'Parenting & Connection Seminar · Weekend Workshop' },
];

const UPCOMING_FILTERS = ['All', 'Businesses', 'Individuals', 'Institutions', 'CSR'];

export default function WorkshopsPage() {
  const [{ upcoming: upcomingEvents, past: pastCaseStudies }] = useState(() => getClassifiedEvents());
  const [upcomingFilter, setUpcomingFilter] = useState('All');
  const [filter, setFilter] = useState('all');
  const [lightboxItem, setLightboxItem] = useState(null);

  const [selectedEvent, setSelectedEvent] = useState(() => getClassifiedEvents().upcoming[0]?.title || '');
  const [regForm, setRegForm] = useState({ name: '', contact: '', organisation: '', participants: '1', consent: false });
  const [regErrors, setRegErrors] = useState({});
  const [regSubmitted, setRegSubmitted] = useState(false);

  const [newsEmail, setNewsEmail] = useState('');
  const [newsError, setNewsError] = useState('');
  const [newsDone, setNewsDone] = useState(false);

  const visibleUpcoming =
    upcomingFilter === 'All'
      ? upcomingEvents
      : upcomingEvents.filter((e) => e.audience === upcomingFilter);

  const visibleEvents = filter === 'all' ? PAST_EVENTS : PAST_EVENTS.filter((e) => e.category === filter);

  const handleRegisterClick = (eventTitle) => {
    setSelectedEvent(eventTitle);
    scrollToElementWithOffset(document.getElementById('event-registration'));
  };

  const handleRegSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!regForm.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!regForm.contact.trim()) nextErrors.contact = 'Please enter your phone or email.';
    if (!regForm.participants || Number(regForm.participants) < 1) nextErrors.participants = 'Please enter at least 1 participant.';
    if (!regForm.consent) nextErrors.consent = 'Please provide consent to register.';

    setRegErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      submitToServer('workshop-registration', { event: selectedEvent, ...regForm });
      setRegSubmitted(true);
      setRegForm({ name: '', contact: '', organisation: '', participants: '1', consent: false });
    } else {
      setRegSubmitted(false);
    }
  };

  const handleNewsSubmit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsEmail.trim())) {
      setNewsError('Please enter a valid email address.');
      setNewsDone(false);
      return;
    }
    setNewsError('');
    submitToServer('newsletter', { email: newsEmail.trim() });
    setNewsDone(true);
    setNewsEmail('');
  };

  return (
    <>
      <SeoHead
        title="Workshops & Events | Arivu, Bengaluru"
        description="Upcoming mental health workshops, registration, and past event case studies by Arivu in JP Nagar, Bengaluru."
        canonicalPath="/workshops-events"
      />

      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Workshops &amp; Events</span>
          </nav>
          <h1>Workshops &amp; Events</h1>
          <p className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 0 }}>
            Experiential learning spaces for emotional wellbeing, leadership, parenting, resilience, and community connection.
          </p>
        </div>
      </section>

      {/* 1. Upcoming Events (2 columns per row, managed via /admin) */}
      <section className="section bg-white">
        <div className="container">
          <span className="eyebrow eyebrow-gold">Upcoming Events</span>
          <h2>Upcoming Workshops &amp; Circles</h2>

          <div className="filter-bar" style={{ marginTop: 18 }}>
            <div className="filter-pills" role="group" aria-label="Filter upcoming events by audience">
              {UPCOMING_FILTERS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  className={`filter-pill${upcomingFilter === chip ? ' active' : ''}`}
                  onClick={() => setUpcomingFilter(chip)}
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {visibleUpcoming.length > 0 ? (
            <div className="grid grid-2">
              {visibleUpcoming.map((ev) => (
                <article key={ev.id} className={`card ${ev.cardClass || ''}`} style={{ padding: 0, overflow: 'hidden' }}>
                  <img
                    src={ev.image || '/assets/images/workshop-session.svg'}
                    alt={ev.title}
                    loading="lazy"
                    style={{ width: '100%', height: 220, objectFit: 'cover' }}
                  />
                  <div style={{ padding: 24, display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                      <span className="tag" style={{ marginBottom: 0 }}>{ev.audience}</span>
                      <span className="tag" style={{ marginBottom: 0, background: 'var(--color-white)' }}>{ev.mode}</span>
                      {ev.seatsLeft && (
                        <span className="tag" style={{ marginBottom: 0, background: 'var(--color-gold-100)', color: 'var(--color-gold-600)' }}>
                          {ev.seatsLeft}
                        </span>
                      )}
                    </div>

                    <h3 style={{ marginBottom: 8 }}>{ev.title}</h3>
                    <p style={{ marginBottom: 6, fontSize: '0.93rem', color: 'var(--color-charcoal)' }}>
                      <strong>Date &amp; Time:</strong> {ev.date} · {ev.time}
                    </p>
                    <p style={{ marginBottom: 10, fontSize: '0.93rem', color: 'var(--color-charcoal)' }}>
                      {ev.mode === 'Offline' ? (
                        <><strong>Venue:</strong> {ev.venue}</>
                      ) : (
                        <>
                          <strong>Meeting Link:</strong>{' '}
                          <a href={ev.meetingLink} target="_blank" rel="noopener noreferrer">
                            Join Online Session
                          </a>
                        </>
                      )}
                    </p>
                    <p
                      style={{
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        marginBottom: 18,
                      }}
                    >
                      {ev.description}
                    </p>

                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      style={{ marginTop: 'auto', alignSelf: 'flex-start' }}
                      onClick={() => handleRegisterClick(ev.title)}
                    >
                      Register
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="card bg-cream text-center" style={{ padding: '36px 24px' }}>
              <p style={{ marginBottom: 16, fontSize: '1.05rem', color: 'var(--color-charcoal)' }}>
                No events scheduled right now. Join our list to hear first.
              </p>
              <a href="#stay-informed" className="btn btn-primary btn-sm" style={{ alignSelf: 'center' }}>
                Join Our List
              </a>
            </div>
          )}
        </div>
      </section>

      {/* 2. Host a Workshop */}
      <section className="section-sm bg-sage-soft">
        <div className="container">
          <div className="card card-sage" style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
            <div style={{ flex: '1 1 520px' }}>
              <span className="eyebrow">For Businesses &amp; Institutions</span>
              <h2 style={{ marginBottom: 8 }}>Host a Workshop</h2>
              <p style={{ marginBottom: 0, color: 'var(--color-charcoal)' }}>
                Looking to organise a tailored workshop, leadership session, or student camp for your organisation or campus?
              </p>
            </div>
            <Link to="/for-businesses#business-enquiry" className="btn btn-primary">
              Enquire to Host a Workshop
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Past Events (Archive as Mini Case Studies) */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 32 }}>
            <span className="eyebrow">Event Archive</span>
            <h2>Past Events &amp; Mini Case Studies</h2>
            <p>Selected workshops, camps, and institutional trainings delivered across Bengaluru and South India.</p>
          </div>

          <div className="grid grid-2">
            {pastCaseStudies.map((cs) => (
              <article key={cs.id} className="card">
                <span className="tag">{cs.date} · {cs.audience}</span>
                <h3>{cs.name}</h3>
                <p>{cs.outcome}</p>
                <div className="grid grid-2" style={{ gap: 12, marginTop: 'auto' }}>
                  {cs.photos.map((photo, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="gallery-item"
                      onClick={() => setLightboxItem(photo)}
                    >
                      <img src={photo.src} alt={photo.alt} loading="lazy" style={{ height: 120 }} width="320" height="120" />
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Highlights Section (Kept Untouched) */}
      <section className="section bg-cream">
        <div className="container">
          <span className="eyebrow">Highlights</span>
          <h2>Past Events &amp; Community Sessions</h2>

          <div className="filter-bar">
            <div className="filter-pills" role="group" aria-label="Filter past events">
              {[
                { key: 'all', label: 'All' },
                { key: 'community', label: 'Community' },
                { key: 'schools', label: 'Schools' },
                { key: 'corporate', label: 'Corporate' },
              ].map((pill) => (
                <button
                  key={pill.key}
                  type="button"
                  className={`filter-pill${filter === pill.key ? ' active' : ''}`}
                  onClick={() => setFilter(pill.key)}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          <div className="gallery-grid">
            {visibleEvents.map((ev) => (
              <button key={ev.id} type="button" className="gallery-item" onClick={() => setLightboxItem(ev)}>
                <img src={ev.src} alt={ev.alt} loading="lazy" width="640" height="400" />
                <div className="gallery-caption">{ev.caption}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Registration Details */}
      <section className="section bg-cream-alt" id="event-registration">
        <div className="container max-w-narrow">
          <div className="form-card">
            <span className="eyebrow eyebrow-gold">Register</span>
            <h2>Event Registration</h2>
            <p>Reserve your spot for an upcoming workshop or circle.</p>
            <form onSubmit={handleRegSubmit} noValidate>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-event">Select Event</label>
                  <select className="form-control" id="reg-event" value={selectedEvent} onChange={(e) => setSelectedEvent(e.target.value)} disabled={upcomingEvents.length === 0}>
                    {upcomingEvents.length > 0 ? (
                      upcomingEvents.map((ev) => (
                        <option key={ev.id} value={ev.title}>{ev.title} ({ev.date})</option>
                      ))
                    ) : (
                      <option value="">No upcoming events open for registration</option>
                    )}
                  </select>
                </div>
                <div className="form-grid form-grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="reg-name">Name *</label>
                    <input className="form-control" type="text" id="reg-name" value={regForm.name} onChange={(e) => setRegForm({ ...regForm, name: e.target.value })} aria-invalid={Boolean(regErrors.name)} />
                    {regErrors.name && <span className="form-error visible">{regErrors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="reg-contact">Contact (Phone or Email) *</label>
                    <input className="form-control" type="text" id="reg-contact" value={regForm.contact} onChange={(e) => setRegForm({ ...regForm, contact: e.target.value })} aria-invalid={Boolean(regErrors.contact)} />
                    {regErrors.contact && <span className="form-error visible">{regErrors.contact}</span>}
                  </div>
                </div>
                <div className="form-grid form-grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="reg-org">Organisation or School (Optional)</label>
                    <input className="form-control" type="text" id="reg-org" value={regForm.organisation} onChange={(e) => setRegForm({ ...regForm, organisation: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="reg-count">Number of Participants *</label>
                    <input className="form-control" type="number" min="1" id="reg-count" value={regForm.participants} onChange={(e) => setRegForm({ ...regForm, participants: e.target.value })} aria-invalid={Boolean(regErrors.participants)} />
                    {regErrors.participants && <span className="form-error visible">{regErrors.participants}</span>}
                  </div>
                </div>
                <label className="form-checkbox">
                  <input type="checkbox" checked={regForm.consent} onChange={(e) => setRegForm({ ...regForm, consent: e.target.checked })} />
                  <span>I consent to ARIVU contacting me regarding this event registration in accordance with the <Link to="/privacy-policy">Privacy Policy</Link>. *</span>
                </label>
                {regErrors.consent && <span className="form-error visible">{regErrors.consent}</span>}
                <button type="submit" className="btn btn-primary">Confirm Registration</button>
              </div>
              {regSubmitted && (
                <div className="form-success visible" role="status">
                  Registration received! We will share venue/joining details with you shortly.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* 6. Stay Informed */}
      <section className="section bg-white" id="stay-informed">
        <div className="container max-w-narrow">
          <div className="form-card text-center">
            <span className="eyebrow">Stay Informed</span>
            <h2>Hear First About New Events</h2>
            <p>Sign up to receive notifications when new workshops, camps, and circles open for registration.</p>
            <form onSubmit={handleNewsSubmit} noValidate style={{ maxWidth: 460, margin: '0 auto' }}>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="events-nl-email" style={{ textAlign: 'left' }}>Email Address *</label>
                  <input
                    className="form-control"
                    type="email"
                    id="events-nl-email"
                    value={newsEmail}
                    onChange={(e) => setNewsEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(newsError)}
                  />
                  {newsError && <span className="form-error visible" style={{ textAlign: 'left' }}>{newsError}</span>}
                </div>
                <button type="submit" className="btn btn-primary">Notify Me</button>
              </div>
              {newsDone && (
                <div className="form-success visible" role="status">
                  You're on the list! We will notify you when new workshops are announced.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}
