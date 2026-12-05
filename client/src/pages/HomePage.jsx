import { useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import FaqAccordion from '../components/FaqAccordion';
import ButterflyHero from '../components/ButterflyHero';
import { getClassifiedEvents } from '../data/events';
import { getTeamMembers } from '../data/team';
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

export default function HomePage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '', consent: false });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const featuredEvent = getClassifiedEvents().upcoming[0];
  const teamPreview = getTeamMembers().slice(0, 4);
  const latestBlogs = getBlogPosts().slice(0, 3);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!form.phone.trim()) nextErrors.phone = 'Please enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = 'Please enter a valid email address.';
    if (!form.service) nextErrors.service = 'Please select a service.';
    if (!form.consent) nextErrors.consent = 'Please provide consent to continue.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setForm({ name: '', phone: '', email: '', service: '', message: '', consent: false });
    } else {
      setSubmitted(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Arivu | Psychotherapist & Leadership Coach in JP Nagar, Bengaluru"
        description="ARIVU by Jayanthi R Prasad offers confidential psychotherapy, counselling, school workshops & corporate leadership coaching in JP Nagar, Bengaluru."
        canonicalPath="/"
      />

      {/* 1. 3D Three.js Butterfly Welcome Banner */}
      <ButterflyHero />

      {/* 2. Clarity, Wellbeing & Leadership Intro Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-narrow text-center">
            <span className="eyebrow eyebrow-gold">Psychotherapy · Coaching · Training</span>
            <h2>Clarity, wellbeing and leadership, for people and the organisations they build.</h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--color-charcoal-muted)', marginBottom: 28 }}>
              Arivu is a team of psychotherapists, coaches and trainers helping you See with awareness, Feel with love and Shine with joy.
            </p>
            <div className="butterfly-btn-row" style={{ maxWidth: 480, margin: '0 auto' }}>
              <Link to="/for-businesses" className="btn btn-primary butterfly-eq-btn">
                Services for Businesses
              </Link>
              <Link to="/for-individuals" className="btn btn-primary butterfly-eq-btn">
                Services for Individuals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Practice Hero (Moved to Section 3) */}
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

      {/* 4. Three Service Cards */}
      <section className="section bg-white" id="how-we-work-together">
        <div className="container">
          <div className="text-center max-w-narrow" style={{ marginBottom: 40 }}>
            <span className="eyebrow">How We Work Together</span>
            <h2>Tailored Support for Individuals, Institutions &amp; Leaders</h2>
            <p>Grounded, evidence-based psychotherapy, educational wellbeing programmes, and executive coaching.</p>
          </div>
          <div className="grid grid-3">
            <article className="card card-sage">
              <div className="card-icon" aria-hidden="true">🌿</div>
              <h3>For Individuals</h3>
              <p>Individual and group psychotherapy, family and parenting support, personal growth.</p>
              <Link to="/for-individuals" className="btn btn-primary btn-sm" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
                Explore individual services
              </Link>
            </article>
            <article className="card card-gold">
              <div className="card-icon" aria-hidden="true">🎓</div>
              <h3>Educational Institution Workshops</h3>
              <p>Interactive mental health, resilience, and emotional regulation programmes for students, educators, and parents.</p>
              <Link to="/educational-institutions" className="btn btn-secondary btn-sm" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
                Explore School Programmes
              </Link>
            </article>
            <article className="card card-lavender">
              <div className="card-icon" aria-hidden="true">✨</div>
              <h3>For Businesses</h3>
              <p>Leadership coaching, workplace wellbeing, team and frontline training, institutions and CSR.</p>
              <Link to="/for-businesses" className="btn btn-primary btn-sm" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
                Explore business services
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* For Organisations (Directly below How We Work Together) */}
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

      {/* 5. About & Credentials */}
      <section className="section bg-cream">
        <div className="container">
          <div className="max-w-narrow text-center">
            <span className="eyebrow">About Jayanthi R Prasad</span>
            <h2>A Safe, Compassionate Space for Lasting Change</h2>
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

      {/* Featured Event (Pulled automatically from Workshops & Events) */}
      {featuredEvent && (
        <section className="section-sm bg-sage-soft">
          <div className="container">
            <div className="card card-gold">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 24 }}>
                <div style={{ flex: '1 1 520px' }}>
                  <span className="eyebrow eyebrow-gold">Featured Event · Next Upcoming Workshop</span>
                  <h2 style={{ marginBottom: 8 }}>{featuredEvent.title}</h2>
                  <p style={{ marginBottom: 8, fontWeight: 500, color: 'var(--color-charcoal)' }}>
                    {featuredEvent.date} · {featuredEvent.time} · {featuredEvent.mode === 'Offline' ? featuredEvent.venue : 'Online'}
                  </p>
                  <p style={{ marginBottom: 0 }}>{featuredEvent.description}</p>
                </div>
                <div className="btn-group">
                  <Link to="/contact" className="btn btn-primary">Register</Link>
                  <Link to="/workshops-events" className="btn btn-secondary">All Workshops</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Preview */}
      <section className="section bg-cream">
        <div className="container">
          <div className="text-center max-w-narrow" style={{ marginBottom: 36 }}>
            <span className="eyebrow">Testimonials</span>
            <h2>Words of Reflection</h2>
            <p>Shared with consent; names withheld for confidentiality.</p>
          </div>
          <div className="grid grid-3">
            <article className="testimonial-card">
              <p className="testimonial-quote">“Working with Jayanthi helped me understand patterns I had carried for years. I always felt heard without judgment.”</p>
              <div><div className="testimonial-author">A. R.</div><div className="testimonial-role">Individual Therapy Client, Bengaluru</div></div>
            </article>
            <article className="testimonial-card">
              <p className="testimonial-quote">“Her workshop for our faculty and students created an immediate, positive shift in how we talk about exam stress.”</p>
              <div><div className="testimonial-author">Principal M. K.</div><div className="testimonial-role">Educational Institution Partner</div></div>
            </article>
            <article className="testimonial-card">
              <p className="testimonial-quote">“Practical, deeply empathetic, and structured. Our leadership team walked away with tools we still use weekly.”</p>
              <div><div className="testimonial-author">S. V.</div><div className="testimonial-role">HR Lead, Bengaluru</div></div>
            </article>
          </div>
            <div className="btn-group" style={{ justifyContent: 'center', marginTop: 28 }}>
            <Link to="/testimonials" className="btn btn-secondary">Read More Testimonials</Link>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Arivu%2C+720%2C+8th+Main+Rd%2C+next+to+DTDC%2C+Dollar+Layout%2C+3rd+Phase%2C+J.+P.+Nagar%2C+Bengaluru%2C+Karnataka+560078"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              Google Reviews ★
            </a>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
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
                  <span className="tag" style={{ alignSelf: 'flex-start' }}>
                    {post.category}{post.readTime ? ` · ${post.readTime}` : ''}
                  </span>
                  <h3>{post.heading}</h3>
                  <p style={{ marginBottom: 18 }}>{post.description}</p>
                  <span className="btn btn-primary btn-sm" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
                    Read on Substack →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7d. FAQ */}
      <section className="section bg-white">
        <div className="container max-w-narrow">
          <div className="text-center" style={{ marginBottom: 32 }}>
            <span className="eyebrow">Common Questions</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={HOME_FAQS} idPrefix="home-faq" />
        </div>
      </section>

      {/* 7e. CTA Strip */}
      <section className="section-sm bg-cream">
        <div className="container">
          <div className="cta-strip">
            <div>
              <h2>Ready to Begin Your Journey?</h2>
              <p>Take the first step toward clarity, emotional balance, and lasting wellbeing.</p>
            </div>
            <div className="btn-group">
              <Link to="/contact" className="btn btn-gold">Book a Session</Link>
              <Link to="/for-individuals" className="btn btn-light">For Individuals</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7f. Contact Form + Map */}
      <section className="section bg-cream" id="home-contact">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'start', gap: 32 }}>
            <div className="form-card">
              <span className="eyebrow">Get in Touch</span>
              <h2>Book a Session or Send an Enquiry</h2>
              <p>Fill out the form below and we will respond within 1–2 business days.</p>
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label" htmlFor="home-name">Full Name *</label>
                    <input className="form-control" type="text" id="home-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={Boolean(errors.name)} />
                    {errors.name && <span className="form-error visible">{errors.name}</span>}
                  </div>
                  <div className="form-grid form-grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="home-phone">Phone / WhatsApp *</label>
                      <input className="form-control" type="tel" id="home-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} aria-invalid={Boolean(errors.phone)} />
                      {errors.phone && <span className="form-error visible">{errors.phone}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="home-email">Email Address *</label>
                      <input className="form-control" type="email" id="home-email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={Boolean(errors.email)} />
                      {errors.email && <span className="form-error visible">{errors.email}</span>}
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="home-service">Service Interested In *</label>
                    <select className="form-control" id="home-service" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} aria-invalid={Boolean(errors.service)}>
                      <option value="">Select a service</option>
                      <option value="Group / Individual Therapy">Group / Individual Therapy</option>
                      <option value="Educational Institution Programs">Educational Institution Programs</option>
                      <option value="Corporate / Leadership Programmes">Corporate / Leadership Programmes</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.service && <span className="form-error visible">{errors.service}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="home-message">Message</label>
                    <textarea className="form-control" id="home-message" rows="3" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Briefly share what brings you here or preferred timings..." />
                  </div>
                  <label className="form-checkbox">
                    <input type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} />
                    <span>I consent to ARIVU contacting me regarding my enquiry in accordance with the <Link to="/privacy-policy">Privacy Policy</Link>. *</span>
                  </label>
                  {errors.consent && <span className="form-error visible">{errors.consent}</span>}
                  <button type="submit" className="btn btn-primary">Send Enquiry</button>
                </div>
                {submitted && (
                  <div className="form-success visible" role="status">
                    Thank you for reaching out. Your enquiry has been received—Jayanthi's team will connect with you shortly.
                  </div>
                )}
              </form>
            </div>

            <div>
              <div className="card" style={{ marginBottom: 20 }}>
                <h3>Visit or Connect</h3>
                <p><strong>Address:</strong> Arivu, 720, 8th Main Rd, next to DTDC, Dollar Layout, 3rd Phase, J. P. Nagar, Bengaluru, Karnataka 560078</p>
                <p><strong>Phone / WhatsApp:</strong> <a href="tel:+919902591332">+91 99025 91332</a></p>
                <p style={{ marginBottom: 0 }}><strong>Email:</strong> <a href="mailto:arivujrp@gmail.com">arivujrp@gmail.com</a></p>
              </div>
              <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                <iframe
                  title="ARIVU Location Map in JP Nagar, Bengaluru"
                  src="https://maps.google.com/maps?q=12.9115513,77.5934898&z=15&output=embed"
                  width="100%"
                  height="320"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
