import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import FaqAccordion from '../components/FaqAccordion';
import { getScrollOffset, scrollToElementWithOffset } from '../components/Layout';

const IN_PAGE_LINKS = [
  { id: 'individual-psychotherapy', label: 'Individual Psychotherapy' },
  { id: 'group-therapy', label: 'Group Therapy' },
  { id: 'areas-we-support', label: 'Areas We Support' },
  { id: 'family-parenting', label: 'Family & Parenting' },
  { id: 'children-teens-students', label: 'Children, Teens & Students' },
  { id: 'personal-growth', label: 'Personal Growth' },
  { id: 'getting-started', label: 'Getting Started' },
];

const SUPPORT_CLUSTERS = [
  {
    title: 'Trauma, Abuse & Emotional Healing',
    desc: 'Processing past wounds, rebuilding safety, and releasing patterns that keep you stuck.',
    clinician: 'Clinician: Jayanthi R Prasad & Trauma-Informed Team',
    tone: 'card-sage',
  },
  {
    title: 'Anxiety, Depression & Life Stress',
    desc: 'Understanding persistent worry, low mood, burnout, and overwhelm with grounded self-regulation tools.',
    clinician: 'Clinician: Jayanthi R Prasad & Counselling Psychologists',
    tone: '',
  },
  {
    title: 'Addiction & Habit Formation',
    desc: 'Compassionate, non-judgmental support to understand triggers and build sustainable daily habits.',
    clinician: 'Clinician: Behavioural & Addiction Support Team',
    tone: 'card-gold',
  },
  {
    title: 'Relationships, Family Conflict & Rapport Building',
    desc: 'Navigating partner dynamics, family tension, communication gaps, and healthy boundaries.',
    clinician: 'Clinician: Jayanthi R Prasad & Family Therapy Team',
    tone: 'card-lavender',
  },
  {
    title: 'Children & Learning',
    desc: 'Support for learning disabilities, speech and listening concerns, and school-age emotional needs.',
    clinician: 'Clinician: Child & Educational Psychology Team',
    note: 'Includes coordination with speech and occupational therapists where needed.',
    tone: '',
  },
  {
    title: 'Body & Health-Related Concerns',
    desc: 'Pain management, sleep disorders, weight management, childbirth & conception, sexual & gynaecological concerns, and body dysfunction.',
    clinician: 'Clinician: Health & Somatic Psychology Team',
    note: 'Coordinated alongside medical and gynaecological care where required.',
    tone: 'card-sage',
  },
  {
    title: 'Psychological Conditions',
    desc: 'Structured psychotherapeutic support for schizophrenia, OCD, bipolar disorder, and related conditions.',
    clinician: 'Clinician: Senior Clinical Team',
    note: 'Where psychiatric care or medication is needed, we refer to and co-care with a psychiatrist.',
    tone: 'card-lavender',
  },
];

const INDIVIDUAL_FAQS = [
  {
    q: 'Is it confidential?',
    a: 'Yes. Everything you share in individual, family, or group sessions is strictly confidential, with standard legal and safety exceptions (such as imminent risk of harm) explained clearly before you begin.',
  },
  {
    q: 'How long does therapy take?',
    a: 'Every person moves at their own pace. Some concerns benefit from focused short-term work (6–12 sessions), while deeper trauma or long-standing patterns unfold over a longer period. We review your progress together regularly.',
  },
  {
    q: 'How much does a session cost?',
    a: 'Session fees vary by individual, family, or group format. Please send an enquiry or message us on WhatsApp for current fee details and availability.',
  },
  {
    q: 'Do you work with children and teens?',
    a: 'Yes. Our team offers age-appropriate counselling for children, adolescents, and students—covering emotional regulation, study skills, identity, and managing academic pressure—often alongside parent check-ins.',
  },
  {
    q: 'What if I am unsure which service I need?',
    a: 'You do not need to have it all figured out before reaching out. Book an introductory call or send us a brief message, and we will help match you with the right approach and clinician.',
  },
];

export default function ForIndividualsPage() {
  const location = useLocation();
  const [activeId, setActiveId] = useState('individual-psychotherapy');
  const [service, setService] = useState('Individual Psychotherapy');
  const [form, setForm] = useState({ name: '', phone: '', email: '', mode: 'Online', message: '', consent: false });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const target = document.getElementById(id);
      if (target) {
        setTimeout(() => scrollToElementWithOffset(target), 60);
      }
    }
  }, [location.hash]);

  useEffect(() => {
    const onScroll = () => {
      const threshold = window.scrollY + getScrollOffset() + 45;
      let current = IN_PAGE_LINKS[0].id;
      IN_PAGE_LINKS.forEach((item) => {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= threshold) {
          current = item.id;
        }
      });
      setActiveId(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpToForm = (selectedService) => {
    setService(selectedService);
    const el = document.getElementById('individuals-enquiry');
    scrollToElementWithOffset(el);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.phone.trim()) nextErrors.phone = 'Please enter your phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = 'Please enter a valid email.';
    if (!form.consent) nextErrors.consent = 'Please provide consent to submit.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setForm({ name: '', phone: '', email: '', mode: 'Online', message: '', consent: false });
    } else {
      setSubmitted(false);
    }
  };

  return (
    <>
      <SeoHead
        title="For Individuals | Psychotherapy & Counselling | Arivu"
        description="Individual psychotherapy, group therapy, family & parenting support, youth programmes, and personal growth coaching at Arivu, JP Nagar Bengaluru."
        canonicalPath="/for-individuals"
      />

      {/* Page Intro */}
      <section className="page-hero" id="top">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">For Individuals</span>
          </nav>
          <span className="eyebrow eyebrow-gold">For Individuals</span>
          <h1>Care, Clarity &amp; Healing at Your Own Pace</h1>
          <p className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 0, fontSize: '1.05rem', color: 'var(--color-charcoal)' }}>
            Psychotherapy is a confidential, collaborative space to explore your thoughts, feelings and behaviours. It is not about quick fixes or advice. It gives you tools to understand the roots of your distress, build healthier ways to regulate yourself, and create lasting change. Our experts offer a compassionate, non-judgmental space where you feel heard, respected and empowered.
          </p>
        </div>
      </section>

      {/* Sticky In-Page Menu */}
      <nav className="sticky-tabbar" aria-label="For Individuals sections">
        <div className="container tabbar-inner">
          {IN_PAGE_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`tabbar-link${activeId === item.id ? ' active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToElementWithOffset(document.getElementById(item.id));
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Section A: Individual Psychotherapy */}
      <section id="individual-psychotherapy" className="section bg-white">
        <div className="container">
          <div className="split-feature">
            <div>
              <span className="eyebrow">1-on-1 Support</span>
              <h2>Individual Psychotherapy</h2>
              <p style={{ fontSize: '1.06rem', color: 'var(--color-charcoal)' }}>
                One-to-one sessions tailored to your needs and goals, using evidence-based approaches. We help you reflect, let go of what no longer serves you, and find peace and contentment in your life.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => jumpToForm('Individual Psychotherapy')}
              >
                Book an introductory call
              </button>
            </div>
            <div className="card card-sage">
              <h3>What to Expect</h3>
              <p>
                A first conversation to understand your concerns, a personalised plan, and regular sessions in a safe, confidential setting.
              </p>
              <div style={{ borderTop: '1px solid var(--color-sage-200)', paddingTop: 14, marginTop: 8 }}>
                <strong>Formats</strong>
                <p style={{ marginBottom: 0 }}>
                  In person at JP Nagar, Bengaluru · Online video sessions
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section B: Group Therapy */}
      <section id="group-therapy" className="section bg-cream">
        <div className="container">
          <div className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 32 }}>
            <span className="eyebrow eyebrow-gold">Shared Circles</span>
            <h2>Group Therapy</h2>
            <p style={{ fontSize: '1.06rem', color: 'var(--color-charcoal)' }}>
              Healing multiplies when it is shared. Listening to others and being seen yourself, in a safe space, builds insight, connection and change.
            </p>
          </div>

          <div className="grid grid-3" style={{ marginBottom: 28 }}>
            <article className="card">
              <h3>Shared Healing</h3>
              <p style={{ marginBottom: 0 }}>When one person opens up, others gain insight and strength.</p>
            </article>
            <article className="card card-lavender">
              <h3>Real Connection</h3>
              <p style={{ marginBottom: 0 }}>Comfort in knowing you are not alone.</p>
            </article>
            <article className="card card-gold">
              <h3>Empowered Growth</h3>
              <p style={{ marginBottom: 0 }}>Reframe past experiences and step into a more confident, fulfilled life.</p>
            </article>
          </div>

          <div className="card bg-white" style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
            <div style={{ flex: '1 1 480px' }}>
              <strong>Group Details:</strong>{' '}
              <span style={{ color: 'var(--color-charcoal-muted)' }}>
                Small, curated circles of 6–10 participants · 75–90 minute sessions · Available online and in JP Nagar, Bengaluru
              </span>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => jumpToForm('Group Therapy')}
            >
              Join the next group
            </button>
          </div>
        </div>
      </section>

      {/* Section C: Areas We Support */}
      <section id="areas-we-support" className="section bg-white">
        <div className="container">
          <div className="text-center max-w-narrow" style={{ marginBottom: 36 }}>
            <span className="eyebrow">Clinical Focus</span>
            <h2>Areas We Support</h2>
            <p>
              Our team brings together varied specialisations so you are matched with the clinician best suited to your concern.
            </p>
          </div>

          <div className="grid grid-2">
            {SUPPORT_CLUSTERS.map((cluster) => (
              <article key={cluster.title} className={`card ${cluster.tone}`}>
                <h3>{cluster.title}</h3>
                <p>{cluster.desc}</p>
                <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-sage-800)', marginBottom: cluster.note ? 6 : 0 }}>
                  {cluster.clinician}
                </p>
                {cluster.note && (
                  <p style={{ fontSize: '0.86rem', fontStyle: 'italic', marginBottom: 0 }}>
                    {cluster.note}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section D & E: Family & Parenting + Children, Teens & Students */}
      <section id="family-parenting" className="section bg-cream-alt">
        <div className="container">
          <div className="grid grid-2">
            <article className="card">
              <span className="eyebrow">Home &amp; Relationships</span>
              <h2>Family &amp; Parenting</h2>
              <p>
                Compassionate support for family conflict resolution, parenting challenges, and children's emotional or behavioural issues.
              </p>
              <p style={{ marginBottom: 20 }}>
                <strong>Formats:</strong> Parent sessions · Family sessions (in-person or online)
              </p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ marginTop: 'auto', alignSelf: 'flex-start' }}
                onClick={() => jumpToForm('Family & Parenting')}
              >
                Enquire about Family Sessions
              </button>
            </article>

            <article id="children-teens-students" className="card card-gold">
              <span className="eyebrow eyebrow-gold">Youth &amp; Students</span>
              <h2>Children, Teens &amp; Students</h2>
              <p>
                Structured programmes and counselling for young people covering study skills, career planning, identity, emotional regulation, and managing academic pressure.
              </p>
              <p style={{ marginBottom: 20 }}>
                Explore upcoming holiday camps and student workshops on our Events page.
              </p>
              <div className="btn-group" style={{ marginTop: 'auto' }}>
                <Link to="/workshops-events" className="btn btn-primary btn-sm">
                  View Camps &amp; Workshops
                </Link>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => jumpToForm('Children, Teens & Students')}
                >
                  Book Youth Support
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Section F: Personal Growth */}
      <section id="personal-growth" className="section-sm bg-white">
        <div className="container">
          <div className="card card-lavender" style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
            <div style={{ flex: '1 1 540px' }}>
              <span className="eyebrow">Coaching</span>
              <h2 style={{ marginBottom: 10 }}>Personal Growth</h2>
              <p style={{ marginBottom: 0, color: 'var(--color-charcoal)' }}>
                Coaching for individuals who want direction, not therapy: clarifying purpose, building sustainable habits, strengthening confidence, and navigating life transitions.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => jumpToForm('Personal Growth Coaching')}
            >
              Explore Personal Coaching
            </button>
          </div>
        </div>
      </section>

      {/* Section G: Getting Started */}
      <section id="getting-started" className="section bg-cream">
        <div className="container">
          <div className="text-center max-w-narrow" style={{ marginBottom: 36 }}>
            <span className="eyebrow">3 Simple Steps</span>
            <h2>Getting Started</h2>
          </div>
          <div className="grid grid-3">
            <div className="card">
              <span className="step-number">1</span>
              <h3>Reach Out</h3>
              <p style={{ marginBottom: 0 }}>Book an introductory call or send a message using the form below.</p>
            </div>
            <div className="card">
              <span className="step-number">2</span>
              <h3>Get Matched</h3>
              <p style={{ marginBottom: 0 }}>We pair you with the expert best suited to your needs and goals.</p>
            </div>
            <div className="card">
              <span className="step-number">3</span>
              <h3>Begin</h3>
              <p style={{ marginBottom: 0 }}>Start at your own pace in a calm, confidential environment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-white">
        <div className="container max-w-narrow">
          <div className="text-center" style={{ marginBottom: 32 }}>
            <span className="eyebrow">Questions</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={INDIVIDUAL_FAQS} idPrefix="ind-faq" />

          {/* Safety Note */}
          <div className="callout-note" style={{ marginTop: 32 }}>
            <strong>Important Safety Note:</strong> Arivu is not an emergency service. If you or someone you know is in immediate danger or experiencing a crisis, please contact emergency services (<strong>112</strong>) or a verified Indian crisis helpline immediately:
            {' '}<strong>Tele-MANAS (Govt. of India): 14416 / 1800-891-4416</strong> · <strong>KIRAN Helpline: 1800-599-0019</strong>.
          </div>
        </div>
      </section>

      {/* Closing Block: Individual Testimonials & Short Enquiry Form */}
      <section className="section bg-cream-alt" id="individuals-enquiry">
        <div className="container">
          <div className="text-center max-w-narrow" style={{ marginBottom: 32 }}>
            <span className="eyebrow">Client Voices</span>
            <h2>Stories of Reflection</h2>
            <p>Shared with written consent; names withheld for confidentiality.</p>
          </div>

          <div className="grid grid-3" style={{ marginBottom: 48 }}>
            <article className="testimonial-card">
              <p className="testimonial-quote">“Working with Arivu helped me understand patterns I had carried for years. I always felt heard without judgment.”</p>
              <div><div className="testimonial-author">A. R.</div><div className="testimonial-role">Individual Psychotherapy Client</div></div>
            </article>
            <article className="testimonial-card">
              <p className="testimonial-quote">“The group circle gave me comfort in knowing I wasn't alone, and practical tools to handle daily stress.”</p>
              <div><div className="testimonial-author">N. S.</div><div className="testimonial-role">Group Therapy Participant</div></div>
            </article>
            <article className="testimonial-card">
              <p className="testimonial-quote">“Our parent sessions brought calm back into how we listen to and support our teenager.”</p>
              <div><div className="testimonial-author">P. M.</div><div className="testimonial-role">Family &amp; Parenting Client</div></div>
            </article>
          </div>

          <div className="max-w-narrow">
            <div className="form-card">
              <span className="eyebrow">Enquire or Book</span>
              <h2>Send an Individual Enquiry</h2>
              <p>Tell us a little about what you are looking for and we will respond within 1–2 business days.</p>
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="form-grid form-grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="ind-name">Full Name *</label>
                      <input className="form-control" type="text" id="ind-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={Boolean(errors.name)} />
                      {errors.name && <span className="form-error visible">{errors.name}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="ind-phone">Phone / WhatsApp *</label>
                      <input className="form-control" type="tel" id="ind-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} aria-invalid={Boolean(errors.phone)} />
                      {errors.phone && <span className="form-error visible">{errors.phone}</span>}
                    </div>
                  </div>
                  <div className="form-grid form-grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="ind-email">Email Address *</label>
                      <input className="form-control" type="email" id="ind-email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={Boolean(errors.email)} />
                      {errors.email && <span className="form-error visible">{errors.email}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="ind-service">Service *</label>
                      <select className="form-control" id="ind-service" value={service} onChange={(e) => setService(e.target.value)}>
                        <option value="Individual Psychotherapy">Individual Psychotherapy</option>
                        <option value="Group Therapy">Group Therapy</option>
                        <option value="Family & Parenting">Family &amp; Parenting</option>
                        <option value="Children, Teens & Students">Children, Teens &amp; Students</option>
                        <option value="Personal Growth Coaching">Personal Growth Coaching</option>
                        <option value="Not sure yet">Not sure yet — help me choose</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="ind-mode">Preferred Mode</label>
                    <select className="form-control" id="ind-mode" value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}>
                      <option value="Online">Online (Video Call)</option>
                      <option value="In-person">In-person (JP Nagar, Bengaluru)</option>
                      <option value="Either">Either / Flexible</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="ind-msg">Message</label>
                    <textarea className="form-control" id="ind-msg" rows="3" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Share your preferred timings or what brings you here..." />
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
                    Thank you! Your enquiry has been received. We will connect with you shortly.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
