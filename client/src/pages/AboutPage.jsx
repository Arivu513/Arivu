import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import { scrollToElementWithOffset } from '../components/Layout';
import { getTeamMembers } from '../data/team';
import { getCredentials } from '../data/credentials';

const APPROACH_METHODS = [
  {
    title: 'Psychotherapy-Led Work',
    desc: 'We look beneath surface symptoms to help you understand emotional patterns, heal past distress, and build lasting self-regulation.',
  },
  {
    title: 'ICF Coaching Methodology',
    desc: 'Structured, forward-looking conversations that help individuals and leaders clarify goals, strengthen accountability, and turn insight into action.',
  },
  {
    title: 'NLP (Neuro-Linguistic Programming)',
    desc: 'Practical techniques to notice and gently reframe unhelpful thought habits, communication loops, and internal reactions.',
  },
  {
    title: 'Psychodrama',
    desc: 'Guided role-play and experiential exercises that let people safely explore real-life situations, perspectives, and relationships in action.',
  },
  {
    title: 'Transactional Analysis (TA)',
    desc: 'A clear, everyday framework for understanding how we communicate and relate to others—helping teams and families shift from conflict to mutual respect.',
  },
];

function renderSafeRichText(text) {
  if (!text) return null;
  const normalized = String(text).replace(/<br\s*\/?>/gi, '\n');
  const tokenRegex = /(<b>[\s\S]*?<\/b>|<strong>[\s\S]*?<\/strong>|\n)/gi;
  const parts = normalized.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;
    if (part === '\n') return <br key={idx} />;
    const boldMatch = part.match(/^<(?:b|strong)>([\s\S]*?)<\/(?:b|strong)>$/i);
    if (boldMatch) {
      return <strong key={idx}>{boldMatch[1]}</strong>;
    }
    return <span key={idx}>{part}</span>;
  });
}

export default function AboutPage() {
  const location = useLocation();
  const [teamMembers] = useState(() => getTeamMembers());
  const [credentials] = useState(() => getCredentials());
  const [carouselOffset, setCarouselOffset] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        setTimeout(() => scrollToElementWithOffset(target), 60);
      }
    }
  }, [location.hash]);

  const toggleBio = (key) => {
    setExpandedId((prev) => (prev === key ? null : key));
  };

  useEffect(() => {
    if (isPaused || credentials.length <= 1) return undefined;
    const timer = setInterval(() => {
      setCarouselOffset((prev) => (prev + 1) % credentials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, credentials.length]);

  const visibleCount = Math.min(5, credentials.length);
  const visibleCredentials = Array.from({ length: visibleCount }, (_, i) => {
    return credentials[(carouselOffset + i) % credentials.length];
  });

  return (
    <>
      <SeoHead
        title="About Arivu | Team, Philosophy & Story | Bengaluru"
        description="Meet the Arivu team of psychotherapists, coaches, and trainers in Bengaluru. Learn our See | Feel | Shine philosophy, story since 2007, and approach."
        canonicalPath="/about"
      />

      {/* Section 1: Who We Are */}
      <section className="page-hero">
        <div className="container">
          <h1>
            <span style={{ display: 'block' }}>A Team Dedicated to Clarity,</span>
            <span style={{ display: 'block' }}>Healing &amp; Human Growth</span>
          </h1>
          <p className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 0, fontSize: '1.08rem', color: 'var(--color-charcoal)' }}>
            Arivu is a team of mental health professionals, coaches and trainers serving organisations and individuals from Bengaluru. Rooted in clinical depth and human warmth, our mission is to make evidence-based psychotherapy, leadership coaching, and practical wellbeing training accessible to people, families, schools, and workplaces.
          </p>
        </div>
      </section>

      {/* Section 2: Our Philosophy (See | Feel | Shine) */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center max-w-narrow" style={{ marginBottom: 36 }}>
            <span className="eyebrow">Our Philosophy</span>
            <h2>See | Feel | Shine</h2>
            <p>We believe that real growth begins with awareness and healing—not quick fixes.</p>
          </div>
          <div className="grid grid-3">
            <article className="card card-sage">
              <div className="card-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3>See with awareness</h3>
              <p className="text-justify" style={{ marginBottom: 0 }}>
                Lasting change starts when we pause and look at our thoughts, patterns, and relationships honestly and kindly. Seeing clearly helps us step out of autopilot and understand what truly needs care.
              </p>
            </article>
            <article className="card card-lavender">
              <div className="card-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </div>
              <h3>Feel with love</h3>
              <p className="text-justify" style={{ marginBottom: 0 }}>
                Healing happens when every emotion—grief, fear, anger, or vulnerability—is met without shame or judgment. When we feel safely, emotional tension softens and self-regulation becomes possible.
              </p>
            </article>
            <article className="card card-gold">
              <div className="card-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              </div>
              <h3>Shine with joy</h3>
              <p className="text-justify" style={{ marginBottom: 0 }}>
                As awareness and healing take root, people naturally grow into steadier, more purposeful versions of themselves—bringing calm, clarity, and warmth into their homes, schools, and workplaces.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Section 3: Our Story */}
      <section className="section bg-cream" id="our-story">
        <div className="container">
          <div className="split-feature">
            <div>
              <span className="eyebrow">Our Story</span>
              <h2>From Samadana in 2007 to Arivu Today</h2>
              <p className="text-justify">
                Arivu’s journey began in 2007 at the Samadana Counseling Centre, where early clinical work revealed how deeply people long for a safe, non-judgmental space to be heard. Over the years, a personal turning point reshaped that work from a purely clinical practice into a broader commitment to human resilience and everyday emotional awareness.
              </p>
              <p className="text-justify" style={{ marginBottom: 0 }}>
                At the heart of Arivu is a simple guiding belief: stay calm, do your best without attachment to expectation, and be genuinely there for others. Today, that same spirit guides our growing team of psychotherapists, coaches, and trainers as we walk alongside individuals, educators, and organisations.
              </p>
            </div>
            <div className="card card-gold text-center" style={{ alignItems: 'center', justifyContent: 'center', padding: '44px 32px' }}>
              <img
                src="/assets/images/arivu-new-web (1).png"
                alt="ARIVU — See | Feel | Shine"
                loading="lazy"
                style={{ width: 240, maxWidth: '100%', height: 'auto', marginBottom: 16 }}
              />
              <p style={{ marginBottom: 0, fontFamily: 'var(--font-heading)', fontSize: '1.1rem', color: 'var(--color-sage-800)' }}>
                See | Feel | Shine
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Our Approach */}
      <section className="section bg-white" id="our-approach">
        <div className="container">
          <div className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 32 }}>
            <span className="eyebrow eyebrow-gold">Our Approach</span>
            <h2>Grounded Methods Explained Plainly</h2>
            <p>We blend clinical psychotherapy with structured coaching and experiential tools, tailored to your context.</p>
          </div>
          <div className="grid grid-3">
            {APPROACH_METHODS.map((m) => (
              <article key={m.title} className="card">
                <h3>{m.title}</h3>
                <p style={{ marginBottom: 0 }}>{m.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Our Board */}
      <section className="section bg-cream-alt" id="our-board">
        <div className="container" id="team">
          <div className="text-center max-w-narrow" style={{ marginBottom: 36 }}>
            <span className="eyebrow">Leadership &amp; Practice</span>
            <h2>Our Board</h2>
            <p>Each member brings specialised clinical, educational, or leadership experience to our shared practice.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {Array.from({ length: Math.ceil(teamMembers.length / 2) }, (_, rowIdx) => {
              const rowMembers = teamMembers.slice(rowIdx * 2, rowIdx * 2 + 2);
              const rowHasOpen = rowMembers.some((m) => (m.id || m.name) === expandedId);
              return (
                <div
                  key={rowIdx}
                  className="grid grid-2"
                  style={{ alignItems: rowHasOpen ? 'start' : 'stretch' }}
                >
                  {rowMembers.map((member) => {
                    const memberKey = member.id || member.name;
                    const isOpen = expandedId === memberKey;
                    return (
                      <article key={memberKey} className="card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                          <img
                            src={member.photo}
                            alt={member.name}
                            loading="lazy"
                            width="88"
                            height="88"
                            style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--color-sage-200)', flexShrink: 0 }}
                          />
                          <div>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: 4 }}>{member.name}</h3>
                            <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-sage-700)', marginBottom: 0 }}>
                              {member.role}
                            </p>
                          </div>
                        </div>

                        {(member.description || member.specialisations) && (
                          <p className="text-justify" style={{ fontSize: '0.94rem', marginBottom: 14 }}>
                            {renderSafeRichText(member.description || member.specialisations)}
                          </p>
                        )}

                        {(member.bio || member.linkedinUrl) && (
                          <div style={{ marginTop: 'auto' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap' }}>
                              {member.bio ? (
                                <button
                                  type="button"
                                  className="card-footer-link"
                                  aria-expanded={isOpen}
                                  onClick={() => toggleBio(memberKey)}
                                  style={{
                                    background: 'none',
                                    border: 'none',
                                    padding: 0,
                                    margin: 0,
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 4,
                                    lineHeight: 1,
                                    fontFamily: 'inherit',
                                    fontSize: '0.92rem',
                                    cursor: 'pointer',
                                  }}
                                >
                                  {isOpen ? 'Show Less ↑' : 'Know More →'}
                                </button>
                              ) : (
                                <span />
                              )}
                              {member.linkedinUrl && (
                                <a
                                  href={member.linkedinUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`Connect with ${member.name} on LinkedIn`}
                                  title="Connect on LinkedIn"
                                  style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 6,
                                    textDecoration: 'none',
                                    fontSize: '0.86rem',
                                    fontWeight: 600,
                                    color: '#0A66C2',
                                    lineHeight: 1,
                                    flexShrink: 0,
                                  }}
                                >
                                  <span>Connect on</span>
                                  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                                    <rect width="24" height="24" rx="4" fill="#0A66C2" />
                                    <path
                                      fill="#FFFFFF"
                                      d="M7.5 9.5H5v9h2.5v-9zM6.25 5.25a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM19 13.25c0-2.6-1.4-3.95-3.45-3.95-1.55 0-2.25.85-2.65 1.45V9.5H10.5v9H13v-4.8c0-1.25.25-2.45 1.8-2.45 1.5 0 1.55 1.4 1.55 2.55v4.7H19v-5.25z"
                                    />
                                  </svg>
                                </a>
                              )}
                            </div>

                            {isOpen && member.bio && (
                              <p className="text-justify" style={{ fontSize: '0.92rem', marginTop: 12, marginBottom: 0 }}>
                                {renderSafeRichText(member.bio)}
                              </p>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Credentials and Affiliations (5-column 5000ms pause-on-hover carousel, uniform logo size) */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center max-w-narrow" style={{ marginBottom: 32 }}>
            <span className="eyebrow">Credentials &amp; Affiliations</span>
            <h2>Certifications, Institutions &amp; Partners</h2>
          </div>

          <div
            className="logo-carousel-wrap"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            <div className="logo-grid-5">
              {visibleCredentials.map((item, idx) => (
                <div key={`${item.id}-${idx}`} className="logo-card-uniform" title={item.name}>
                  <div className="logo-box-uniform">
                    <img src={item.logo} alt={item.name} loading="lazy" />
                  </div>
                  <span className="logo-card-label">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Call to Action */}
      <section className="section-sm bg-cream">
        <div className="container">
          <div className="cta-strip">
            <div>
              <h2>Work With Us</h2>
              <p>Whether you are seeking personal support or building a healthier organisation, we are here to help.</p>
            </div>
            <div className="btn-group">
              <Link to="/for-businesses" className="btn btn-gold">Services for Businesses</Link>
              <Link to="/for-individuals" className="btn btn-light">Services for Individuals</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
