import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import FaqAccordion from '../components/FaqAccordion';
// import ButterflyHero from '../components/ButterflyHero';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import { getClassifiedEvents } from '../data/events';
import { getBlogPosts } from '../data/blogs';

const HOME_FAQS = [
  {
    q: 'How do I know if psychotherapy is right for me?',
    a: 'You do not need to be in a crisis to begin therapy. Whether you are navigating anxiety, grief, relationship strain, or seeking personal clarity, psychotherapy offers a confidential, structured space to grow.',
  },
  {
    q: 'Are sessions available both online and in-person?',
    a: 'Yes. In-person sessions are held at our JP Nagar 3rd Phase centre in Bengaluru, and online sessions are available via secure video call.',
  },
  {
    q: 'Is everything I share kept confidential?',
    a: 'Yes. Strict confidentiality is foundational to ethical practice, with standard legal and safety exceptions (such as imminent risk of harm) explained clearly at intake.',
  },
];

function renderEventVenue(ev) {
  const onlineNode = ev.meetingLink ? (
    <a href={ev.meetingLink} target="_blank" rel="noopener noreferrer">
      Online
    </a>
  ) : (
    'Online'
  );
  if (ev.mode === 'Online') return onlineNode;
  if (ev.mode === 'Online & Offline') {
    return (
      <>
        {ev.venue} · {onlineNode}
      </>
    );
  }
  return ev.venue;
}

export default function HomePage() {
  const upcomingEvents = getClassifiedEvents().upcoming;
  const visibleEvents = upcomingEvents.slice(0, 3);
  const latestBlogs = getBlogPosts().slice(0, 3);

  return (
    <>
      <SeoHead
        title="Arivu | Psychotherapist & Leadership Coach in JP Nagar, Bengaluru"
        description="ARIVU by Jayanthi R Prasad offers confidential psychotherapy, counselling, school workshops & corporate leadership coaching in JP Nagar, Bengaluru."
        canonicalPath="/"
      />

      {/* 1. 3D Three.js Butterfly Welcome Banner (Hidden — uncomment below and its import above to restore)
      <ButterflyHero />
      */}

      {/* 1. Calm Sunrise Welcome Hero */}
      <section className="calm-sunrise-hero" aria-label="Welcome">
        <div className="calm-sunrise-bg" aria-hidden="true" />
        <div className="calm-sunrise-overlay" aria-hidden="true" />
        <div className="container">
          <div className="calm-sunrise-content">
            <h1>See Clearly. Feel Deeply. Shine Within.</h1>
            <p style={{ marginBottom: 26, fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--color-charcoal)', maxWidth: 540 }}>
              ARIVU offers confidential psychotherapy, counselling, school wellbeing programmes, and executive leadership coaching in Bengaluru. Rooted in clinical depth and human warmth, we support individuals, families, educators, and organisations in building emotional resilience and lasting transformation.
            </p>
            <a href="#how-we-work-together" className="btn btn-primary">
              Know More
            </a>
          </div>
        </div>
      </section>

      {/* 3. Practice Hero (Hidden — uncomment below to restore)
      <section className="hero" id="intro-hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow eyebrow-gold">Psychotherapy · Counselling · Leadership Coaching</span>
            <h2>ARIVU | Jayanthi R Prasad</h2>
            <p className="hero-tagline">See | Feel | Shine</p>
            <ul className="hero-pillars">
              <li><strong>See with awareness:</strong> yourself and life, clearly and kindly.</li>
              <li><strong>Feel with love:</strong> every emotion, without judgment.</li>
              <li><strong>Shine with joy:</strong> grow into your happy, peaceful self.</li>
            </ul>
            <p className="hero-sub">A journey of healing, love, and lasting happiness.</p>
            <div className="btn-group">
              <Link to="/contact" className="btn btn-primary">Book a Session</Link>
              <a href="#how-we-work-together" className="btn btn-secondary">Explore Services</a>
            </div>
            <div className="trust-strip" aria-label="Practice highlights">
              <span>✓ 10+ years of experience</span>
              <span>✓ Confidential</span>
              <span>✓ Online &amp; In-person (JP Nagar, Bengaluru)</span>
            </div>
          </div>
          <div className="hero-visual-card">
            <img
              src="/assets/images/jayanthi-portrait.svg"
              alt="Jayanthi R Prasad, Psychotherapist and Leadership Coach at Arivu in JP Nagar, Bengaluru"
              width="640"
              height="480"
            />
          </div>
        </div>
      </section>
      */}

      {/* 4. Three Service Cards */}
      <section className="section bg-white" id="how-we-work-together">
        <div className="container">
          <div className="text-center max-w-narrow" style={{ marginBottom: 40 }}>
            <span className="eyebrow">Our Services</span>
            <h2>Tailored Support for Businesses, Individuals &amp; Institutions</h2>
            <p>Grounded, evidence-based psychotherapy, wellbeing programs, and executive coaching.</p>
          </div>
          <div className="grid grid-3">
            <article className="card card-lavender">
              <div className="card-icon" aria-hidden="true">✨</div>
              <h3>For Businesses</h3>
              <ul className="service-tick-list">
                <li>Leadership Coaching</li>
                <li>Workplace Well-being</li>
                <li>Communication</li>
                <li>Operational Training</li>
                <li>CSR &amp; Social Impact</li>
              </ul>
              <Link to="/for-businesses" className="btn btn-primary btn-sm" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
                Explore More
              </Link>
            </article>
            <article className="card card-sage">
              <div className="card-icon" aria-hidden="true">🌿</div>
              <h3>For Individuals</h3>
              <ul className="service-tick-list">
                <li>1-on-1 Therapy</li>
                <li>Group Therapy</li>
                <li>Family &amp; Parenting</li>
                <li>Children &amp; Teens</li>
                <li>Personal Growth</li>
              </ul>
              <Link to="/for-individuals" className="btn btn-primary btn-sm" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
                Explore More
              </Link>
            </article>
            <article className="card card-lavender">
              <div className="card-icon" aria-hidden="true">🎓</div>
              <h3>For Institutions</h3>
              <p>Interactive mental health, resilience, and emotional regulation programmes for students, educators, and parents.</p>
              <Link to="/educational-institutions" className="btn btn-primary btn-sm" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
                Explore More
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* For Organisations (Hidden — uncomment below to restore)
      <section className="section-sm bg-sage-soft">
        <div className="container">
          <div className="card card-sage" style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
            <div style={{ flex: '1 1 540px' }}>
              <span className="eyebrow">For Organisations</span>
              <h2 style={{ marginBottom: 10 }}>Corporate Coaching &amp; Workplace Wellbeing</h2>
              <p style={{ marginBottom: 0, color: 'var(--color-charcoal)' }}>
                I design and deliver tailored workshops on mental health, resilience and effective communication within organisations, addressing the specific challenges of teams and employees to create a healthier, more productive and supportive workplace.
              </p>
            </div>
            <Link to="/leadership-programmes" className="btn btn-primary">Explore Leadership Programmes</Link>
          </div>
        </div>
      </section>
      */}

      {/* Workshops & Events */}
      {upcomingEvents.length > 0 && (
        <section className="section-sm bg-sage-soft">
          <div className="container">
            <div className="text-center max-w-narrow" style={{ marginBottom: 24 }}>
              <span className="eyebrow eyebrow-gold" style={{ marginBottom: 0 }}>Workshops &amp; Events</span>
            </div>

            {upcomingEvents.length === 1 ? (
              <div className="card card-gold" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'stretch' }}>
                  <img
                    src={visibleEvents[0].image || '/assets/images/workshop-session.svg'}
                    alt={visibleEvents[0].title}
                    loading="lazy"
                    style={{ width: 280, minHeight: 200, flex: '0 1 280px', objectFit: 'cover' }}
                  />
                  <div style={{ flex: '1 1 420px', padding: 28, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 24 }}>
                    <div style={{ flex: '1 1 320px' }}>
                      <span className="tag" style={{ marginBottom: 10 }}>
                        {visibleEvents[0].date} · {visibleEvents[0].time}
                      </span>
                      <h2 style={{ marginBottom: 12 }}>{visibleEvents[0].title}</h2>
                      <hr style={{ border: 0, borderTop: '1px solid rgba(0, 0, 0, 0.08)', margin: '0 0 12px' }} />
                      <p style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 12, fontWeight: 500, color: 'var(--color-charcoal)' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, marginTop: 4, color: 'var(--color-sage-700)' }}>
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        <span>{renderEventVenue(visibleEvents[0])}</span>
                      </p>
                      <p style={{ marginBottom: 0 }}>{visibleEvents[0].description}</p>
                    </div>
                    <div className="btn-group">
                      <Link to="/contact" className="btn btn-primary">Register</Link>
                      <Link to="/workshops-events" className="btn btn-secondary">All Workshops</Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className={`grid ${upcomingEvents.length === 2 ? 'grid-2' : 'grid-3'}`}>
                  {visibleEvents.map((ev) => (
                    <article key={ev.id} className={`card ${ev.cardClass || ''}`} style={{ padding: 0, overflow: 'hidden' }}>
                      <img
                        src={ev.image || '/assets/images/workshop-session.svg'}
                        alt={ev.title}
                        loading="lazy"
                        style={{ width: '100%', height: 190, objectFit: 'cover' }}
                      />
                      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', flex: 1 }}>
                        <span className="tag" style={{ marginBottom: 12, alignSelf: 'flex-start' }}>
                          {ev.date} · {ev.time}
                        </span>
                        <h3 style={{ marginBottom: 12 }}>{ev.title}</h3>
                        <hr style={{ border: 0, borderTop: '1px solid rgba(0, 0, 0, 0.08)', margin: '0 0 12px' }} />
                        <p style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 12, fontSize: '0.92rem', color: 'var(--color-charcoal)' }}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, marginTop: 3, color: 'var(--color-sage-700)' }}>
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                            <circle cx="12" cy="10" r="3" />
                          </svg>
                          <span>{renderEventVenue(ev)}</span>
                        </p>
                        <p style={{ marginBottom: 18 }}>{ev.description}</p>
                        <Link to="/contact" className="btn btn-primary btn-sm" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
                          Register
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
                {upcomingEvents.length > 3 && (
                  <div style={{ display: 'flex', justifyContent: 'center', marginTop: 28 }}>
                    <Link to="/workshops-events" className="btn btn-secondary">All Workshops</Link>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      )}

      {/* 5. About & Credentials */}
      <section className="section bg-cream">
        <div className="container">
          <div className="text-center">
            <span className="eyebrow"> About Arivu</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.7vw, 2.35rem)' }}>
              A Safe, Compassionate Space for Lasting Transformation
            </h2>
          </div>
          <div className="max-w-narrow text-center">
            <div className="sunrise-divider" aria-hidden="true">☀️</div>
            <p className="text-justify" style={{ fontSize: '1.07rem', color: 'var(--color-charcoal)' }}>
              As a mental health professional with 10+ years of experience, my practice is built on the principles of psychotherapy, a collaborative journey to help individuals navigate life's challenges, gain deeper self-awareness and cultivate meaningful personal growth.
            </p>
            <p className="text-justify">
              Psychotherapy is a confidential process where we explore your thoughts, feelings and behaviours in a safe, supportive environment. It is not about quick fixes or advice, but about equipping you with tools to understand the root causes of distress, healthier self-regulation, and positive lasting change.
            </p>
            <p className="text-justify">
              Whether you're facing anxiety, depression, relationship issues, trauma, or simply seeking purpose and fulfilment, I offer a compassionate, non-judgmental space, using evidence-based approaches tailored to you.
            </p>
          </div>

          <div className="grid grid-4" style={{ marginTop: 36 }}>
            <div className="card">
              <h4>Qualifications</h4>
              <p style={{ marginBottom: 0 }}>M.Sc. in Counselling Psychology &amp; Psychotherapy</p>
            </div>
            <div className="card">
              <h4>Practice Experience</h4>
              <p style={{ marginBottom: 0 }}>10+ Years in Clinical &amp; Organisational Practice</p>
            </div>
            <div className="card">
              <h4>Certifications</h4>
              <p style={{ marginBottom: 0 }}>ICF Coaching, NLP, Psychodrama &amp; Transactional Analysis</p>
            </div>
            <div className="card">
              <h4>Languages</h4>
              <p style={{ marginBottom: 0 }}>English, Kannada, Hindi</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Approach: See | Feel | Shine */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center max-w-narrow" style={{ marginBottom: 40 }}>
            <span className="eyebrow eyebrow-gold">Our Approach</span>
            <h2>See | Feel | Shine</h2>
            <p>A gentle, grounded philosophy that guides every therapy session, workshop, and coaching conversation.</p>
          </div>
          <div className="grid grid-3">
            <article className="card card-sage text-center" style={{ alignItems: 'center', padding: '36px 28px' }}>
              <div
                className="card-icon"
                style={{ width: 60, height: 60, borderRadius: '50%', background: 'var(--color-white)', border: '1px solid var(--color-sage-200)', marginBottom: 18 }}
                aria-hidden="true"
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3E5B47" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3>See with awareness</h3>
              <p style={{ marginBottom: 0 }}>Yourself and life, clearly and kindly.</p>
            </article>

            <article className="card card-lavender text-center" style={{ alignItems: 'center', padding: '36px 28px' }}>
              <div
                className="card-icon"
                style={{ width: 60, height: 60, borderRadius: '50%', background: 'var(--color-white)', border: '1px solid #DCD4E8', marginBottom: 18 }}
                aria-hidden="true"
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7B6896" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </div>
              <h3>Feel with love</h3>
              <p style={{ marginBottom: 0 }}>Every emotion, without judgment.</p>
            </article>

            <article className="card card-gold text-center" style={{ alignItems: 'center', padding: '36px 28px' }}>
              <div
                className="card-icon"
                style={{ width: 60, height: 60, borderRadius: '50%', background: 'var(--color-white)', border: '1px solid #EBD8AC', marginBottom: 18 }}
                aria-hidden="true"
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#9C701E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              </div>
              <h3>Shine with joy</h3>
              <p style={{ marginBottom: 0 }}>Grow into your happy, peaceful self.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel (Synced with /testimonials & /admin) */}
      <TestimonialsCarousel bgClass="bg-cream" />

      {/* Meet the Team (Hidden — uncomment below to restore)
      <section className="section bg-white">
        <div className="container">
          <div className="text-center max-w-narrow" style={{ marginBottom: 36 }}>
            <span className="eyebrow">Our Experts</span>
            <h2>Meet the Team</h2>
            <p>Psychotherapists, counsellors, coaches, and trainers dedicated to your wellbeing and growth.</p>
          </div>
          <div className="grid grid-4">
            {teamPreview.map((member) => (
              <article className="card text-center" key={member.id || member.name} style={{ alignItems: 'center' }}>
                <img
                  src={member.photo}
                  alt={member.name}
                  loading="lazy"
                  width="140"
                  height="140"
                  style={{
                    width: 120,
                    height: 120,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid var(--color-sage-200)',
                    marginBottom: 16,
                  }}
                />
                <h3 style={{ fontSize: '1.15rem', marginBottom: 6 }}>{member.name}</h3>
                <p style={{ marginBottom: 0, fontSize: '0.92rem' }}>{member.role || member.specialisations}</p>
              </article>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: 32 }}>
            <Link to="/about#team" className="btn btn-primary">Meet the full team</Link>
          </div>
        </div>
      </section>
      */}

      {/* 7c. Latest Blog */}
      <section className="section bg-cream-alt">
        <div className="container">

          <div className="text-center max-w-narrow" style={{ marginBottom: 32 }}>
            <span className="eyebrow">From the Blog</span>
            <h2>Latest Reflections &amp; Insights</h2>
          </div>
          <div className="grid grid-3">
            {latestBlogs.map((post) => (
              <a
                key={post.id}
                href={post.substackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card"
                style={{ padding: 0, overflow: 'hidden', textDecoration: 'none', color: 'inherit' }}
              >
                <img
                  src={post.image || '/assets/images/workshop-session.svg'}
                  alt={post.heading}
                  loading="lazy"
                  style={{ width: '100%', height: 185, objectFit: 'cover' }}
                />
                <div style={{ padding: 24, display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h3>{post.heading}</h3>
                  <p style={{ marginBottom: 18 }}>{post.description}</p>
                  <span className="btn btn-primary btn-sm" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
                    Read More
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7d. FAQ (Hidden — uncomment below to restore)
      <section className="section bg-white">
        <div className="container max-w-narrow">
          <div className="text-center" style={{ marginBottom: 32 }}>
            <span className="eyebrow">Common Questions</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={HOME_FAQS} idPrefix="home-faq" />
        </div>
      </section>
      */}

      {/* 7e. CTA Strip */}
      <section className="section-sm bg-cream">
        <div className="container">
          <div className="cta-strip">
            <div>
              <h2>Ready to Begin Your Journey?</h2>
              <p>Take the first step toward clarity, emotional balance, and lasting wellbeing.</p>
            </div>
            <div className="btn-group">
              <Link to="/contact" className="btn btn-gold">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
