import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import FaqAccordion from '../components/FaqAccordion';
import CredentialsCarousel from '../components/CredentialsCarousel';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import ServiceCta from '../components/ServiceCta';
import { getScrollOffset, scrollToElementWithOffset } from '../components/Layout';

const IN_PAGE_LINKS = [
  { id: 'leadership-coaching', label: 'Leadership Coaching', icon: 'briefcase' },
  { id: 'workplace-wellbeing', label: 'Workplace Wellbeing', icon: 'heart' },
  { id: 'team-effectiveness', label: 'Team Effectiveness', icon: 'users' },
  { id: 'frontline-training', label: 'Frontline Training', icon: 'award' },
  { id: 'csr-social-impact', label: 'CSR Impact', icon: 'globe' },
  { id: 'how-we-work', label: 'How We Work', icon: 'layers' },
];

function TabIcon({ name }) {
  const props = { width: 34, height: 34, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  switch (name) {
    case 'briefcase':
      return <svg {...props}><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /></svg>;
    case 'heart':
      return <svg {...props}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>;
    case 'users':
      return <svg {...props}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
    case 'award':
      return <svg {...props}><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg>;
    case 'book':
      return <svg {...props}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>;
    case 'globe':
      return <svg {...props}><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>;
    default:
      return <svg {...props}><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></svg>;
  }
}

const BUSINESS_FAQS = [
  {
    q: 'Are sessions confidential?',
    a: 'Yes. Individual executive coaching and any employee one-to-one support are strictly confidential. Only anonymised, aggregate themes or attendance summaries (where agreed) are shared with HR or sponsors.',
  },
  {
    q: 'Can programmes be online or on-site?',
    a: 'Both. We deliver on-site workshops and retreats in Bengaluru and across India, as well as live interactive online sessions for distributed teams.',
  },
  {
    q: 'What languages do you work in?',
    a: 'English, Kannada, and Hindi.',
  },
  {
    q: 'What group sizes can you handle?',
    a: 'Interactive workshops work best with 15–30 participants per batch; for larger teams or frontline staff, we run structured batch-wise cohorts. Executive coaching is 1:1.',
  },
  {
    q: 'How long does a typical engagement run?',
    a: 'From single half-day or full-day workshops to multi-week wellbeing series and 3–6 month leadership coaching engagements.',
  },
];

export default function LeadershipPage() {
  const location = useLocation();
  const [activeId, setActiveId] = useState('leadership-coaching');

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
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
    scrollToElementWithOffset(document.getElementById('business-enquiry'));
  };

  return (
    <>
      <SeoHead
        title="For Businesses | Coaching, Wellbeing & Training | Arivu"
        description="Arivu combines psychotherapy, ICF coaching and training to build resourceful leaders, resilient teams, frontline skills, and CSR impact."
        canonicalPath="/for-businesses"
      />

      {/* Page Intro */}
      <section className="page-hero page-hero-service" id="top">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span>
            <span aria-current="page">For Businesses</span>
          </nav>
          <span className="eyebrow eyebrow-gold">For Businesses</span>
          <h1>Resourceful Leaders, Resilient Teams &amp; Clearer Workplaces</h1>
          <p className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 0, fontSize: '1.05rem', color: 'var(--color-charcoal)' }}>
            Organisations perform best when their people are resourceful, resilient and clear. Arivu combines psychotherapy, coaching and training to build leaders and teams who are well, not just productive. Every programme is designed around your people and your context.
          </p>

          <nav className="hero-tab-grid" aria-label="For Businesses sections">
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

      {/* Section A: Leadership & Executive Coaching */}
      <section id="leadership-coaching" className="section bg-white">
        <div className="container">
          <div className="split-feature" style={{ marginBottom: 28 }}>
            <div>
              <span className="eyebrow">Executive &amp; Manager Development</span>
              <h2>Leadership &amp; Executive Coaching</h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--color-charcoal)' }}>
                Our signature approach blends psychotherapy with ICF coaching. First we help leaders reach a resourceful, healthy state by working through stress, identity conflicts and personal clarity. Then coaching helps them define meaningful goals and build leadership capability. The result is growth that lasts, because it starts with self-awareness.
              </p>
              <p style={{ fontStyle: 'italic', fontWeight: 500, color: 'var(--color-sage-800)' }}>
                “Empowered managers inspire engaged, fulfilled teams.”
              </p>
              <button type="button" className="btn btn-primary" onClick={() => jumpToForm('Leadership & Executive Coaching')}>
                Request a leadership proposal
              </button>
            </div>
            <div className="card card-sage">
              <p><strong>Ideal for:</strong> Senior leaders, newly promoted managers, high-potential talent.</p>
              <p><strong>Formats:</strong> One-to-one coaching engagements, leadership cohorts, and executive workshops.</p>
              <p style={{ marginBottom: 0 }}><strong>Outcomes:</strong> Stronger self-awareness, clearer decision-making, emotional intelligence, resilient leadership.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section B: Workplace Wellbeing & Mental Health */}
      <section id="workplace-wellbeing" className="section bg-cream">
        <div className="container">
          <div className="split-feature">
            <div>
              <span className="eyebrow eyebrow-gold">Employee Wellbeing</span>
              <h2>Workplace Wellbeing &amp; Mental Health</h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--color-charcoal)' }}>
                Tailored workshops that strengthen mental health, resilience and communication inside your organisation. Programmes address the specific pressures your teams face and support a healthier, more productive, more supportive workplace.
              </p>
              <button type="button" className="btn btn-primary" onClick={() => jumpToForm('Workplace Wellbeing & Mental Health')}>
                Plan a wellbeing programme
              </button>
            </div>
            <div className="card">
              <p><strong>Typical topics:</strong> Stress management, emotional intelligence, resilience, handling change, and healthy boundaries.</p>
              <p><strong>Formats:</strong> Half-day or full-day workshops, recurring wellbeing series, group sessions, and confidential one-to-one support for employees.</p>
              <div className="callout-note" style={{ margin: '8px 0 0' }}>
                <strong>Confidentiality for HR:</strong> Individual employee disclosures and 1:1 records are strictly confidential and never shared with the employer. Only anonymised, aggregate participation or theme summaries are provided where agreed.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section C: Team Effectiveness & Communication */}
      <section id="team-effectiveness" className="section bg-white">
        <div className="container">
          <div className="split-feature">
            <div>
              <span className="eyebrow">Collaboration &amp; Trust</span>
              <h2>Team Effectiveness &amp; Communication</h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--color-charcoal)' }}>
                Practical programmes that improve how teams talk, understand each other and resolve friction. We draw on Transactional Analysis, Psychodrama and NLP, along with rapport building and conflict resolution.
              </p>
              <button type="button" className="btn btn-primary" onClick={() => jumpToForm('Team Effectiveness & Communication')}>
                Book a team workshop
              </button>
            </div>
            <div className="card card-lavender">
              <p><strong>Ideal for:</strong> Cross-functional teams, managers and direct reports, teams in transition.</p>
              <p><strong>Formats:</strong> Interactive workshops, role-play and psychodrama sessions, team retreats.</p>
              <p style={{ marginBottom: 0 }}><strong>Outcomes:</strong> Better communication, less conflict, stronger trust and collaboration.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section D: Frontline & Operational Training */}
      <section id="frontline-training" className="section bg-cream">
        <div className="container">
          <div className="split-feature">
            <div>
              <span className="eyebrow eyebrow-gold">Service &amp; Operations</span>
              <h2>Frontline &amp; Operational Training</h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--color-charcoal)' }}>
                Behavioural and soft-skills training for customer-facing and operational teams, delivered in batches—including experience training stewards and hospitality/transport service teams.
              </p>
              <button type="button" className="btn btn-primary" onClick={() => jumpToForm('Frontline & Operational Training')}>
                Discuss a training batch
              </button>
            </div>
            <div className="card card-gold">
              <p><strong>Ideal for:</strong> Hospitality, transport, retail, service and vendor teams.</p>
              <p><strong>Formats:</strong> Batch-wise on-site training, short high-energy sessions, Happiness Training for morale and engagement.</p>
              <p style={{ marginBottom: 0 }}><strong>Outcomes:</strong> Better customer interactions, stronger discipline and morale, a more positive workplace.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section F: CSR & Social Impact */}
      <section id="csr-social-impact" className="section bg-white">
        <div className="container">
          <div className="split-feature">
            <div>
              <span className="eyebrow eyebrow-gold">Community &amp; CSR</span>
              <h2>CSR &amp; Social Impact</h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--color-charcoal)' }}>
                Partner with Arivu to put your CSR budget behind programmes with visible human impact. Since 2013 Arivu has run a summer camp with the Karnataka Spastics Society for children who are autistic, have Down syndrome, are physically challenged, or come from impoverished backgrounds. The camp has usually been funded by corporates.
              </p>
              <button type="button" className="btn btn-primary" onClick={() => jumpToForm('CSR & Social Impact')}>
                Explore a CSR partnership
              </button>
            </div>
            <div className="card">
              <p><strong>Partnership options:</strong> Sponsor a camp, co-fund a programme, design a custom CSR initiative, or organise employee volunteering.</p>
              <p><strong>Impact snapshot:</strong> Annual residential and day camps running consistently since 2013 in Bengaluru.</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 8 }}>
                <img src="/assets/images/workshop-session.svg" alt="CSR summer camp activity" style={{ width: 92, height: 64, borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} width="92" height="64" />
                <span style={{ fontSize: '0.88rem', color: 'var(--color-charcoal-muted)' }}>Supporting children and families through annual community camps.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section G: How We Work */}
      <section id="how-we-work" className="section bg-white">
        <div className="container">
          <div className="text-center max-w-narrow" style={{ marginBottom: 36 }}>
            <span className="eyebrow">Process</span>
            <h2>How We Work</h2>
          </div>
          <div className="grid grid-4">
            <div className="card card-sage">
              <span className="step-number">1</span>
              <h3>Discover</h3>
              <p style={{ marginBottom: 0 }}>A conversation to understand your people, goals and constraints.</p>
            </div>
            <div className="card">
              <span className="step-number">2</span>
              <h3>Design</h3>
              <p style={{ marginBottom: 0 }}>A customised programme and proposal.</p>
            </div>
            <div className="card card-lavender">
              <span className="step-number">3</span>
              <h3>Deliver</h3>
              <p style={{ marginBottom: 0 }}>Facilitated sessions by the right expert from our team.</p>
            </div>
            <div className="card card-gold">
              <span className="step-number">4</span>
              <h3>Review</h3>
              <p style={{ marginBottom: 0 }}>Feedback and outcomes shared with you.</p>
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
          <div className="text-center" style={{ marginBottom: 28 }}>
            <span className="eyebrow">Questions</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={BUSINESS_FAQS} idPrefix="biz-faq" />
        </div>
      </section>

      {/* CTA */}
      <ServiceCta
        id="business-enquiry"
        heading="Start a Conversation for Your Organisation"
        description="Share your goals or request a tailored programme via email or WhatsApp."
        bgClass="bg-cream"
      />
    </>
  );
}
