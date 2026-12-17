import { useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import Lightbox from '../components/Lightbox';
import { getClassifiedEvents } from '../data/events';
import { submitToServer } from '../data/apiSync';

export default function WorkshopsPage() {
  const [{ upcoming: upcomingEvents, autoMovedPast }] = useState(() => getClassifiedEvents());
  const [expandedIds, setExpandedIds] = useState({});
  const [lightboxItem, setLightboxItem] = useState(null);
  const [newsEmail, setNewsEmail] = useState('');
  const [newsError, setNewsError] = useState('');
  const [newsDone, setNewsDone] = useState(false);

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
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
          <h1>Workshops &amp; Events</h1>
          <p className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 0 }}>
            Experiential learning spaces for emotional wellbeing, leadership, parenting, resilience, and community connection.
          </p>
        </div>
      </section>

      {/* 1. Upcoming Events (2 columns per row, managed via /admin) */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 32 }}>
            <span className="eyebrow">Upcoming</span>
            <h2>Upcoming Workshops &amp; Events</h2>
          </div>
          {upcomingEvents.length > 0 ? (
            <div className="grid grid-2">
              {upcomingEvents.map((ev) => {
                const isExpanded = Boolean(expandedIds[ev.id]);
                return (
                <article key={ev.id} className={`card ${ev.cardClass || ''}`} style={{ padding: 0, overflow: 'hidden' }}>
                  <img
                    src={ev.image || '/assets/images/workshop-session.svg'}
                    alt={ev.title}
                    loading="lazy"
                    style={{ width: '100%', height: 220, objectFit: 'cover' }}
                  />
                  <div style={{ padding: 24, display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                      <span className="tag" style={{ marginBottom: 0, background: 'var(--color-white)' }}>{ev.mode}</span>
                      <span className="tag" style={{ marginBottom: 0 }}>{ev.date} · {ev.time}</span>
                    </div>

                    <h3 style={{ marginBottom: 12, lineHeight: 1.35 }}>{ev.title}</h3>
                    <hr style={{ border: 0, borderTop: '1px solid rgba(0, 0, 0, 0.08)', margin: '0 0 12px' }} />
                    <p style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 12, fontSize: '0.93rem', lineHeight: 1.65, color: 'var(--color-charcoal)' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, marginTop: 4, color: 'var(--color-sage-700)' }}>
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span>
                        {ev.mode === 'Online' ? (
                          ev.meetingLink ? (
                            <a href={ev.meetingLink} target="_blank" rel="noopener noreferrer">
                              Online
                            </a>
                          ) : (
                            'Online'
                          )
                        ) : ev.mode === 'Online & Offline' ? (
                          <>
                            {ev.venue} ·{' '}
                            {ev.meetingLink ? (
                              <a href={ev.meetingLink} target="_blank" rel="noopener noreferrer">
                                Online
                              </a>
                            ) : (
                              'Online'
                            )}
                          </>
                        ) : (
                          ev.venue
                        )}
                      </span>
                    </p>

                    {ev.description && (
                      <div style={{ marginBottom: 18 }}>
                        <button
                          type="button"
                          className="testimonial-readmore-btn"
                          style={{ marginTop: 0, marginBottom: isExpanded ? 10 : 0 }}
                          aria-expanded={isExpanded}
                          onClick={() => toggleExpand(ev.id)}
                        >
                          {isExpanded ? 'Show Less ↑' : 'Know More →'}
                        </button>
                        {isExpanded && (
                          <p style={{ marginBottom: 0, lineHeight: 1.7 }}>
                            {ev.description}
                          </p>
                        )}
                      </div>
                    )}

                    <Link
                      to="/contact"
                      className="btn btn-primary btn-sm"
                      style={{ marginTop: 'auto', alignSelf: 'flex-start' }}
                    >
                      Register
                    </Link>
                  </div>
                </article>
                );
              })}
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

      {/* 3. Past Events (Auto-moved when event date passes — Image, Heading & Date only) */}
      <section className="section bg-cream">
        <div className="container">
          <div className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 32 }}>
            <span className="eyebrow">Completed</span>
            <h2>Past Events</h2>
          </div>

          {autoMovedPast.length > 0 ? (
            <div className="grid grid-3">
              {autoMovedPast.map((ev) => {
                const imgSrc = ev.photos?.[0]?.src || '/assets/images/workshop-session.svg';
                return (
                  <button
                    key={ev.id}
                    type="button"
                    className="gallery-item"
                    style={{ textAlign: 'left', background: 'var(--color-white)', border: '1px solid var(--color-border)' }}
                    onClick={() => setLightboxItem({ src: imgSrc, alt: ev.name, caption: `${ev.name} · ${ev.date}` })}
                  >
                    <img src={imgSrc} alt={ev.name} loading="lazy" width="640" height="400" />
                    <div style={{ padding: 20 }}>
                      <h3 style={{ fontSize: '1.12rem', marginBottom: 6, color: 'var(--color-charcoal)' }}>{ev.name}</h3>
                      <p style={{ marginBottom: 0, fontSize: '0.9rem', color: 'var(--color-charcoal-muted)' }}>{ev.date}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="card bg-white text-center" style={{ padding: '32px 24px' }}>
              <p style={{ marginBottom: 0 }}>Completed workshops will appear here automatically once their scheduled date has passed.</p>
            </div>
          )}
        </div>
      </section>

      {/* 6. Stay Informed (Hidden — uncomment below to restore)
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
      */}

      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}
