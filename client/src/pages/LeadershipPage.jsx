import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import FaqAccordion from '../components/FaqAccordion';
import { getScrollOffset, scrollToElementWithOffset } from '../components/Layout';

const IN_PAGE_LINKS = [
  { id: 'leadership-coaching', label: 'Leadership & Executive Coaching' },
  { id: 'workplace-wellbeing', label: 'Workplace Wellbeing' },
  { id: 'team-effectiveness', label: 'Team Effectiveness' },
  { id: 'frontline-training', label: 'Frontline Training' },
  { id: 'educational-institutions', label: 'Educational Institutions' },
  { id: 'csr-social-impact', label: 'CSR & Social Impact' },
  { id: 'how-we-work', label: 'How We Work' },
];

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
  const [programme, setProgramme] = useState('Leadership & Executive Coaching');
  const [form, setForm] = useState({ name: '', organisation: '', role: '', teamSize: '', message: '', consent: false });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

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

  const jumpToForm = (selectedProgramme) => {
    setProgramme(selectedProgramme);
    scrollToElementWithOffset(document.getElementById('business-enquiry'));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.organisation.trim()) nextErrors.organisation = 'Please enter your organisation name.';
    if (!form.role.trim()) nextErrors.role = 'Please enter your role.';
    if (!form.consent) nextErrors.consent = 'Please provide consent to submit.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setForm({ name: '', organisation: '', role: '', teamSize: '', message: '', consent: false });
    } else {
      setSubmitted(false);
    }
  };

  return (
    <>
      <SeoHead
        title="For Businesses | Coaching, Wellbeing & Training | Arivu"
        description="Arivu combines psychotherapy, ICF coaching and training to build resourceful leaders, resilient teams, frontline skills, and CSR impact."
        canonicalPath="/for-businesses"
      />

      {/* Page Intro */}
      <section className="page-hero" id="top">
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
        </div>
      </section>

      {/* Sticky In-Page Menu */}
      <nav className="sticky-tabbar" aria-label="For Businesses sections">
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

      {/* Section E: Educational Institutions */}
      <section id="educational-institutions" className="section bg-white">
        <div className="container">
          <div className="split-feature">
            <div>
              <span className="eyebrow">Schools, Colleges &amp; Universities</span>
              <h2>Educational Institutions</h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--color-charcoal)' }}>
                Programmes for schools, colleges and universities, covering both students and the educators who guide them. Arivu has trained more than 5,000 teachers across South India and has worked with MBA students, agricultural science students and pre-university students.
              </p>
              <div className="btn-group">
                <button type="button" className="btn btn-primary" onClick={() => jumpToForm('Educational Institutions')}>
                  Invite us to your institution
                </button>
                <Link to="/educational-institutions" className="btn btn-secondary">
                  View Full Education Page
                </Link>
              </div>
            </div>
            <div className="card card-sage">
              <p><strong>For students:</strong> Study skills, career planning, identity and purpose, managing pressure, personal development.</p>
              <p><strong>For educators:</strong> Teacher training, classroom wellbeing, communication with students and parents.</p>
              <p style={{ marginBottom: 0 }}><strong>Formats:</strong> Workshops, multi-day programmes, residential camps.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section F: CSR & Social Impact */}
      <section id="csr-social-impact" className="section bg-cream">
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

      {/* FAQ */}
      <section className="section bg-cream-alt">
        <div className="container max-w-narrow">
          <div className="text-center" style={{ marginBottom: 28 }}>
            <span className="eyebrow">Questions</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={BUSINESS_FAQS} idPrefix="biz-faq" />
        </div>
      </section>

      {/* Closing Block: Client Logos, Business Testimonials & Short Enquiry Form */}
      <section className="section bg-white" id="business-enquiry">
        <div className="container">
          {/* Client Logos (calm, grounded placeholders — no inflated counters) */}
          <div className="text-center max-w-narrow" style={{ marginBottom: 24 }}>
            <span className="eyebrow">Organisations We Have Worked With</span>
            <h2>Client &amp; Partner Organisations</h2>
          </div>
          <div className="grid grid-4" style={{ marginBottom: 48 }}>
            {['M.S. Ramaiah Institutions', 'Karnataka Spastics Society', 'GKVK Bengaluru', 'ICF Coaching Practice'].map((label) => (
              <div key={label} className="card text-center" style={{ justifyContent: 'center', minHeight: 90, background: 'var(--color-cream)' }}>
                <span style={{ fontWeight: 600, color: 'var(--color-charcoal-muted)' }}>{label}</span>
              </div>
            ))}
          </div>

          {/* Business Testimonials */}
          <div className="grid grid-3" style={{ marginBottom: 48 }}>
            <article className="testimonial-card">
              <p className="testimonial-quote">“Practical, deeply empathetic, and structured. Our leadership team walked away with tools we still use weekly.”</p>
              <div><div className="testimonial-author">S. V.</div><div className="testimonial-role">HR Lead, Bengaluru</div></div>
            </article>
            <article className="testimonial-card">
              <p className="testimonial-quote">“The team communication workshop helped our managers navigate difficult conversations with far more clarity and care.”</p>
              <div><div className="testimonial-author">K. D.</div><div className="testimonial-role">Engineering Manager</div></div>
            </article>
            <article className="testimonial-card">
              <p className="testimonial-quote">“Our faculty and students responded immediately to Arivu's calm, engaging facilitation style.”</p>
              <div><div className="testimonial-author">Principal M. K.</div><div className="testimonial-role">Educational Institution Partner</div></div>
            </article>
          </div>

          {/* Short Enquiry Form */}
          <div className="max-w-narrow">
            <div className="form-card">
              <span className="eyebrow">Enquire</span>
              <h2>Start a Conversation for Your Organisation</h2>
              <p>Share your context and we will follow up with a tailored proposal.</p>
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="form-grid form-grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="biz-name">Name *</label>
                      <input className="form-control" type="text" id="biz-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={Boolean(errors.name)} />
                      {errors.name && <span className="form-error visible">{errors.name}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="biz-org">Organisation *</label>
                      <input className="form-control" type="text" id="biz-org" value={form.organisation} onChange={(e) => setForm({ ...form, organisation: e.target.value })} aria-invalid={Boolean(errors.organisation)} />
                      {errors.organisation && <span className="form-error visible">{errors.organisation}</span>}
                    </div>
                  </div>
                  <div className="form-grid form-grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="biz-role">Role *</label>
                      <input className="form-control" type="text" id="biz-role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="e.g., HR Lead, L&D Manager, Founder" aria-invalid={Boolean(errors.role)} />
                      {errors.role && <span className="form-error visible">{errors.role}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="biz-prog">Programme of Interest</label>
                      <select className="form-control" id="biz-prog" value={programme} onChange={(e) => setProgramme(e.target.value)}>
                        <option value="Leadership & Executive Coaching">Leadership &amp; Executive Coaching</option>
                        <option value="Workplace Wellbeing & Mental Health">Workplace Wellbeing &amp; Mental Health</option>
                        <option value="Team Effectiveness & Communication">Team Effectiveness &amp; Communication</option>
                        <option value="Frontline & Operational Training">Frontline &amp; Operational Training</option>
                        <option value="Educational Institutions">Educational Institutions</option>
                        <option value="CSR & Social Impact">CSR &amp; Social Impact</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="biz-size">Team Size</label>
                    <input className="form-control" type="text" id="biz-size" value={form.teamSize} onChange={(e) => setForm({ ...form, teamSize: e.target.value })} placeholder="e.g., 15 managers or 60 frontline staff" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="biz-msg">Message</label>
                    <textarea className="form-control" id="biz-msg" rows="4" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Share your goals, preferred format (online/on-site), and tentative timeline..." />
                  </div>
                  <label className="form-checkbox">
                    <input type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} />
                    <span>I consent to ARIVU contacting me regarding this enquiry in accordance with the <Link to="/privacy-policy">Privacy Policy</Link>. *</span>
                  </label>
                  {errors.consent && <span className="form-error visible">{errors.consent}</span>}
                  <button type="submit" className="btn btn-primary">Send Business Enquiry</button>
                </div>
                {submitted && (
                  <div className="form-success visible" role="status">
                    Thank you! Your enquiry has been received. We will reach out shortly to schedule a discovery conversation.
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
