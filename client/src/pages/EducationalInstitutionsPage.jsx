import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import FaqAccordion from '../components/FaqAccordion';
import CredentialsCarousel from '../components/CredentialsCarousel';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import ServiceCta from '../components/ServiceCta';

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
          <h1>Institution Programs</h1>
          <p style={{ marginLeft: 0, marginBottom: 0 }}>
            <span style={{ display: 'block' }}>
              Healthy learning environments begin with emotionally supported students, empowered educators, and aware parents.
            </span>
            <span style={{ display: 'block' }}>
              Arivu partners with schools and colleges to build psychologically safe, resilient campuses.
            </span>
          </p>

          <Link to="/contact" className="btn btn-primary" style={{ marginTop: 24 }}>
            Contact Us
          </Link>
        </div>
      </section>

      <section id="campus-ecosystem" className="section bg-white">
        <div className="container">
          <span className="eyebrow">Who These Programmes Serve</span>
          <h2>Supporting the Whole Campus Ecosystem</h2>
          <div className="grid grid-3">
            <div className="card card-sage">
              <div className="card-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <h3>Students</h3>
              <p style={{ marginBottom: 0 }}>Age-appropriate workshops on exam stress, emotional literacy, peer relationships, digital wellbeing, and self-confidence.</p>
            </div>
            <div className="card card-gold">
              <div className="card-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
              </div>
              <h3>Teachers &amp; Faculty</h3>
              <p style={{ marginBottom: 0 }}>Equipping educators to recognise early signs of distress, prevent burnout, and foster empathetic classroom management.</p>
            </div>
            <div className="card card-lavender">
              <div className="card-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </div>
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
            <div className="grid grid-2" style={{ gap: 20 }}>
              <div className="card card-sage">
                <div className="card-icon" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="6" />
                    <circle cx="12" cy="12" r="2" />
                  </svg>
                </div>
                <h4 style={{ marginBottom: 6 }}>For Students</h4>
                <p style={{ marginBottom: 0 }}>Study skills, career planning, identity and purpose, managing pressure, personal development.</p>
              </div>
              <div className="card card-gold">
                <div className="card-icon" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h4 style={{ marginBottom: 6 }}>For Educators</h4>
                <p style={{ marginBottom: 0 }}>Teacher training, classroom wellbeing, communication with students and parents.</p>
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
