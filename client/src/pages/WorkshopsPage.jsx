import { useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import Lightbox from '../components/Lightbox';
import { getClassifiedEvents } from '../data/events';
import { submitToServer } from '../data/apiSync';

export default function WorkshopsPage() {
  const [{ upcoming: upcomingEvents, autoMovedPast }] = useState(() => getClassifiedEvents());
  const [lightboxItem, setLightboxItem] = useState(null);
  const [newsEmail, setNewsEmail] = useState('');
  const [newsError, setNewsError] = useState('');
  const [newsDone, setNewsDone] = useState(false);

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
          {upcomingEvents.length > 0 ? (
            <div className="grid grid-2">
              {upcomingEvents.map((ev) => (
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

                    <Link
                      to="/contact"
                      className="btn btn-primary btn-sm"
                      style={{ marginTop: 'auto', alignSelf: 'flex-start' }}
                    >
                      Register
                    </Link>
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
