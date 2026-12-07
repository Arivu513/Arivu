import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import FaqAccordion from '../components/FaqAccordion';
import CredentialsCarousel from '../components/CredentialsCarousel';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import ServiceCta from '../components/ServiceCta';
import { scrollToElementWithOffset } from '../components/Layout';

const INSTITUTION_TABS = [
  { id: 'campus-ecosystem', label: 'Campus Ecosystem', icon: 'users' },
  { id: 'workshop-modules', label: 'Workshop Modules', icon: 'book' },
  { id: 'institution-enquiry', label: 'Invite Arivu', icon: 'mail' },
];

function TabIcon({ name }) {
  const props = { width: 34, height: 34, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  if (name === 'users') {
    return <svg {...props}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
  }
  if (name === 'book') {
    return <svg {...props}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>;
  }
  return <svg {...props}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>;
}

const SCHOOL_FAQS = [
  {
    q: "Can programmes be customised to our school's academic calendar?",
    a: "Yes. Every module is tailored to your institution's age groups, language needs, and term schedule.",
  },
  {
    q: 'Do you conduct sessions for both students and parents?',
    a: 'Yes. We design separate, age-appropriate sessions for students, professional development for teachers, and interactive seminars for parents.',
  },
  {
    q: 'Are workshops available on-campus and online?',
    a: 'Yes. We deliver on-campus workshops across Bengaluru and pan-India, as well as live interactive online sessions.',
  },
];

export default function EducationalInstitutionsPage() {

  return (
    <>
      <SeoHead
        title="Educational Institution Programs | Arivu, Bengaluru"
        description="Mental health, emotional resilience, and wellbeing workshops for students, teachers, and parents at schools and colleges."
        canonicalPath="/educational-institutions"
      />

      <section className="page-hero page-hero-service">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span>
            <span aria-current="page">For Institutions</span>
          </nav>
          <span className="eyebrow eyebrow-gold">Schools, Colleges &amp; Universities</span>
          <h1>Educational Institution Programs</h1>
          <p className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 0 }}>
            Healthy learning environments begin with emotionally supported students, empowered educators, and aware parents. Arivu partners with schools and colleges to build psychologically safe, resilient campuses.
          </p>

          <nav className="hero-tab-grid" aria-label="For Institutions sections">
            {INSTITUTION_TABS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="hero-tab-box"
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

      <section id="campus-ecosystem" className="section bg-white">
        <div className="container">
          <span className="eyebrow">Who These Programmes Serve</span>
          <h2>Supporting the Whole Campus Ecosystem</h2>
          <div className="grid grid-3">
            <div className="card card-sage">
              <h3>Students</h3>
              <p style={{ marginBottom: 0 }}>Age-appropriate workshops on exam stress, emotional literacy, peer relationships, digital wellbeing, and self-confidence.</p>
            </div>
            <div className="card card-gold">
              <h3>Teachers &amp; Faculty</h3>
              <p style={{ marginBottom: 0 }}>Equipping educators to recognise early signs of distress, prevent burnout, and foster empathetic classroom management.</p>
            </div>
            <div className="card card-lavender">
              <h3>Parents</h3>
              <p style={{ marginBottom: 0 }}>Interactive sessions on mindful parenting, adolescent communication, navigating academic pressure, and emotional connection.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="workshop-modules" className="section bg-cream">
        <div className="container">
          <span className="eyebrow eyebrow-gold">Programme Modules &amp; Formats</span>
          <h2>Tailored Campus Wellbeing Workshops</h2>
          <div className="grid grid-2" style={{ marginBottom: 28 }}>
            <div className="card card-gold">
              <h3>Core Programme Modules</h3>
              <ul style={{ paddingLeft: 18, margin: 0, color: 'var(--color-charcoal-muted)' }}>
                <li><strong>See | Feel | Shine Student Resilience Series</strong> (Grades 6–12 &amp; College)</li>
                <li><strong>Educator Wellbeing &amp; Classroom Empathy</strong></li>
                <li><strong>Parenting in a Changing World</strong> (Interactive Seminars)</li>
                <li><strong>Campus Counselling &amp; Referral Frameworks</strong></li>
              </ul>
            </div>
            <div className="card">
              <h3>Delivery Formats &amp; Outcomes</h3>
              <p><strong>Formats:</strong> Single-day workshops, multi-week modules, faculty PD days, or parent orientation talks (on-campus in Bengaluru or online).</p>
              <p style={{ marginBottom: 0 }}><strong>Outcomes:</strong> Reduced exam anxiety, stronger student-teacher rapport, early intervention awareness, and calmer parent-child communication.</p>
            </div>
          </div>

          <div className="card">
            <h3>Past Partner Institutions</h3>
            <p>
              Partner schools, pre-university colleges, agricultural universities, and management institutes across Bengaluru and South India. Arivu has trained more than 5,000 teachers across South India and has worked with MBA students, agricultural science students, and pre-university students.
            </p>
            <div className="grid grid-3" style={{ gap: 16 }}>
              <div>
                <p style={{ marginBottom: 0 }}><strong>For students:</strong> Study skills, career planning, identity and purpose, managing pressure, personal development.</p>
              </div>
              <div>
                <p style={{ marginBottom: 0 }}><strong>For educators:</strong> Teacher training, classroom wellbeing, communication with students and parents.</p>
              </div>
              <div>
                <p style={{ marginBottom: 0 }}><strong>Formats:</strong> Workshops, multi-day programmes, residential camps.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials & Affiliations Carousel */}
      <CredentialsCarousel bgClass="bg-white" />

      {/* Testimonials Carousel */}
      <TestimonialsCarousel bgClass="bg-cream" />

      <section className="section bg-white">
        <div className="container max-w-narrow">
          <div className="text-center" style={{ marginBottom: 28 }}>
            <span className="eyebrow">Questions</span>
            <h2>Institution Programme FAQ</h2>
          </div>
          <FaqAccordion items={SCHOOL_FAQS} idPrefix="edu-faq" />
        </div>
      </section>

      <ServiceCta
        id="institution-enquiry"
        heading="Invite Arivu to Your Institution"
        description="Connect via email or WhatsApp to plan a tailored workshop or camp for your campus."
        bgClass="bg-cream"
      />
    </>
  );
}
