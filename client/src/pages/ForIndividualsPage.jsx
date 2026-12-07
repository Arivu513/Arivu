import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import FaqAccordion from '../components/FaqAccordion';
import CredentialsCarousel from '../components/CredentialsCarousel';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import ServiceCta from '../components/ServiceCta';
import { getScrollOffset, scrollToElementWithOffset } from '../components/Layout';

const IN_PAGE_LINKS = [
  { id: 'areas-we-support', label: 'Areas We Support', icon: 'heart' },
  { id: 'individual-psychotherapy', label: '1-on-1 Therapy', icon: 'user' },
  { id: 'group-therapy', label: 'Group Therapy', icon: 'users' },
  { id: 'family-parenting', label: 'Family & Parenting', icon: 'home' },
  { id: 'children-teens-students', label: 'Children & Teens', icon: 'sun' },
  { id: 'personal-growth', label: 'Personal Growth', icon: 'compass' },
  { id: 'getting-started', label: 'Getting Started', icon: 'check' },
];

function TabIcon({ name }) {
  const props = { width: 34, height: 34, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  switch (name) {
    case 'user':
      return <svg {...props}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>;
    case 'users':
      return <svg {...props}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
    case 'heart':
      return <svg {...props}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>;
    case 'home':
      return <svg {...props}><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>;
    case 'sun':
      return <svg {...props}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></svg>;
    case 'compass':
      return <svg {...props}><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></svg>;
    default:
      return <svg {...props}><polyline points="20 6 9 17 4 12" /></svg>;
  }
}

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
  const [activeId, setActiveId] = useState('areas-we-support');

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

  const jumpToForm = () => {
    const el = document.getElementById('individuals-enquiry');
    scrollToElementWithOffset(el);
  };

  return (
    <>
      <SeoHead
        title="For Individuals | Psychotherapy & Counselling | Arivu"
        description="Individual psychotherapy, group therapy, family & parenting support, youth programmes, and personal growth coaching at Arivu, JP Nagar Bengaluru."
        canonicalPath="/for-individuals"
      />

      {/* Page Intro */}
      <section className="page-hero page-hero-service" id="top">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">For Individuals</span>
          </nav>
          <span className="eyebrow eyebrow-gold">For Individuals</span>
          <h1>Care, Clarity &amp; Healing at Your Own Pace</h1>
          <p className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 0, fontSize: '1.05rem', color: 'var(--color-charcoal)' }}>
            Psychotherapy is a confidential, collaborative space to explore your thoughts, feelings and behaviours. It is not about quick fixes or advice. It gives you tools to understand the roots of your distress, build healthier ways to regulate yourself, and create lasting change. Our experts offer a compassionate, non-judgmental space where you feel heard, respected and empowered.
          </p>

          <nav className="hero-tab-grid" aria-label="For Individuals sections">
            {IN_PAGE_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`hero-tab-box${activeId === item.id ? ' active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToElementWithOffset(document.getElementById(item.id));
                }}
              >
                <span className="hero-tab-icon">
                  <TabIcon name={item.icon} />
                </span>
                <span className="hero-tab-title">{item.label}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Section 2: Areas We Support */}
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

      {/* Section A: Individual Psychotherapy */}
      <section id="individual-psychotherapy" className="section bg-cream">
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
      <section id="group-therapy" className="section bg-white">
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

      {/* Credentials & Affiliations Carousel */}
      <CredentialsCarousel bgClass="bg-white" />

      {/* Testimonials Carousel */}
      <TestimonialsCarousel bgClass="bg-cream" />

      {/* FAQ */}
      <section className="section bg-white">
        <div className="container max-w-narrow">
          <div className="text-center" style={{ marginBottom: 32 }}>
            <span className="eyebrow">Questions</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={INDIVIDUAL_FAQS} idPrefix="ind-faq" />
        </div>
      </section>

      {/* CTA */}
      <ServiceCta
        id="individuals-enquiry"
        heading="Ready to Begin Your Journey?"
        description="Reach out via email or WhatsApp to schedule your confidential session."
        bgClass="bg-cream"
      />
    </>
  );
}
