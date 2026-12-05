import { useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import FaqAccordion from '../components/FaqAccordion';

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
  const [form, setForm] = useState({ institution: '', name: '', email: '', phone: '', audience: 'Students, Teachers & Parents', message: '', consent: false });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.institution.trim()) nextErrors.institution = 'Please enter your school or college name.';
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = 'Please enter a valid email.';
    if (!form.phone.trim()) nextErrors.phone = 'Please enter your phone number.';
    if (!form.consent) nextErrors.consent = 'Please provide consent to submit.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setForm({ institution: '', name: '', email: '', phone: '', audience: 'Students, Teachers & Parents', message: '', consent: false });
    } else {
      setSubmitted(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Educational Institution Programs | Arivu, Bengaluru"
        description="Mental health, emotional resilience, and wellbeing workshops for students, teachers, and parents at schools and colleges."
        canonicalPath="/educational-institutions"
      />

      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span>
            <span aria-current="page">Educational Institution Programs</span>
          </nav>
          <span className="eyebrow eyebrow-gold">Schools, Colleges &amp; Universities</span>
          <h1>Educational Institution Programs</h1>
          <p className="max-w-narrow" style={{ marginLeft: 0 }}>
            Healthy learning environments begin with emotionally supported students, empowered educators, and aware parents. Arivu partners with schools and colleges to build psychologically safe, resilient campuses.
          </p>
          <div className="btn-group">
            <a href="#institution-enquiry" className="btn btn-primary">Invite Me to Your Institution</a>
            <Link to="/for-individuals" className="btn btn-secondary">Services for Individuals</Link>
          </div>
        </div>
      </section>

      <section className="section bg-white">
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

      <section className="section bg-cream">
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
            <p style={{ marginBottom: 0 }}>Partner schools, pre-university colleges, agricultural universities, and management institutes across Bengaluru and South India.</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-narrow">
          <div className="text-center" style={{ marginBottom: 28 }}>
            <span className="eyebrow">Questions</span>
            <h2>Institution Programme FAQ</h2>
          </div>
          <FaqAccordion items={SCHOOL_FAQS} idPrefix="edu-faq" />
        </div>
      </section>

      <section className="section bg-cream-alt" id="institution-enquiry">
        <div className="container max-w-narrow">
          <div className="form-card">
            <span className="eyebrow eyebrow-gold">Institution Enquiry</span>
            <h2>Invite Me to Your Institution</h2>
            <p>Share your campus details and goals, and we will design a tailored programme.</p>
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-grid form-grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="edu-inst">School / College Name *</label>
                    <input className="form-control" type="text" id="edu-inst" value={form.institution} onChange={(e) => setForm({ ...form, institution: e.target.value })} aria-invalid={Boolean(errors.institution)} />
                    {errors.institution && <span className="form-error visible">{errors.institution}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="edu-name">Contact Person *</label>
                    <input className="form-control" type="text" id="edu-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={Boolean(errors.name)} />
                    {errors.name && <span className="form-error visible">{errors.name}</span>}
                  </div>
                </div>
                <div className="form-grid form-grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="edu-email">Email Address *</label>
                    <input className="form-control" type="email" id="edu-email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={Boolean(errors.email)} />
                    {errors.email && <span className="form-error visible">{errors.email}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="edu-phone">Phone / WhatsApp *</label>
                    <input className="form-control" type="tel" id="edu-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} aria-invalid={Boolean(errors.phone)} />
                    {errors.phone && <span className="form-error visible">{errors.phone}</span>}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="edu-audience">Primary Audience</label>
                  <select className="form-control" id="edu-audience" value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })}>
                    <option value="Students, Teachers & Parents">Students, Teachers &amp; Parents</option>
                    <option value="Students">Students</option>
                    <option value="Teachers & Faculty">Teachers &amp; Faculty</option>
                    <option value="Parents">Parents</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="edu-msg">Message &amp; Preferred Dates</label>
                  <textarea className="form-control" id="edu-msg" rows="4" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Share grade levels, approximate group size, and tentative dates..." />
                </div>
                <label className="form-checkbox">
                  <input type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} />
                  <span>I consent to ARIVU contacting me regarding this enquiry in accordance with the <Link to="/privacy-policy">Privacy Policy</Link>. *</span>
                </label>
                {errors.consent && <span className="form-error visible">{errors.consent}</span>}
                <button type="submit" className="btn btn-primary">Send Institution Enquiry</button>
              </div>
              {submitted && (
                <div className="form-success visible" role="status">
                  Thank you! Your institution enquiry has been received. We will respond within 1–2 business days.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
