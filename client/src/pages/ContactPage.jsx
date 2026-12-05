import { useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import { submitToServer } from '../data/apiSync';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', mode: 'Online', datetime: '', message: '', consent: false });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!form.phone.trim()) nextErrors.phone = 'Please enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = 'Please enter a valid email address.';
    if (!form.service) nextErrors.service = 'Please select a service.';
    if (!form.consent) nextErrors.consent = 'Please provide consent to submit.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      submitToServer('contact', form);
      setSubmitted(true);
      setForm({ name: '', phone: '', email: '', service: '', mode: 'Online', datetime: '', message: '', consent: false });
    } else {
      setSubmitted(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Contact & Book a Session | Arivu, JP Nagar Bengaluru"
        description="Book an online or in-person psychotherapy, counselling, or coaching session with Jayanthi R Prasad in JP Nagar, Bengaluru."
        canonicalPath="/contact"
      />

      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Contact / Book a Session</span>
          </nav>
          <h1>Contact &amp; Book a Session</h1>
          <p className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 0 }}>
            Reach out to schedule an individual or group session, or to enquire about school and corporate programmes.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'start', gap: 36 }}>
            <div className="form-card" id="contact-form">
              <h2>Book a Session</h2>
              <p>Fields marked * are required. All enquiries are handled confidentially.</p>
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label" htmlFor="c-name">Full Name *</label>
                    <input className="form-control" type="text" id="c-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={Boolean(errors.name)} />
                    {errors.name && <span className="form-error visible">{errors.name}</span>}
                  </div>
                  <div className="form-grid form-grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="c-phone">Phone / WhatsApp *</label>
                      <input className="form-control" type="tel" id="c-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} aria-invalid={Boolean(errors.phone)} />
                      {errors.phone && <span className="form-error visible">{errors.phone}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="c-email">Email Address *</label>
                      <input className="form-control" type="email" id="c-email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={Boolean(errors.email)} />
                      {errors.email && <span className="form-error visible">{errors.email}</span>}
                    </div>
                  </div>
                  <div className="form-grid form-grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="c-service">Service *</label>
                      <select className="form-control" id="c-service" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} aria-invalid={Boolean(errors.service)}>
                        <option value="">Select a service</option>
                        <option value="Therapy">Therapy (Individual / Group)</option>
                        <option value="Educational Programs">Educational Programs</option>
                        <option value="Corporate">Corporate / Leadership Coaching</option>
                        <option value="Other">Other</option>
                      </select>
                      {errors.service && <span className="form-error visible">{errors.service}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="c-mode">Preferred Mode *</label>
                      <select className="form-control" id="c-mode" value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}>
                        <option value="Online">Online (Video)</option>
                        <option value="In-person">In-person (JP Nagar, Bengaluru)</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="c-datetime">Preferred Date &amp; Time</label>
                    <input className="form-control" type="text" id="c-datetime" value={form.datetime} onChange={(e) => setForm({ ...form, datetime: e.target.value })} placeholder="e.g., Weekday mornings or Saturday after 11 AM" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="c-message">Message</label>
                    <textarea className="form-control" id="c-message" rows="4" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Share a brief note about what you'd like support with..." />
                  </div>
                  <label className="form-checkbox">
                    <input type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} />
                    <span>I consent to ARIVU contacting me regarding my request in accordance with the <Link to="/privacy-policy">Privacy Policy</Link> and <Link to="/terms">Terms &amp; Disclaimer</Link>. *</span>
                  </label>
                  {errors.consent && <span className="form-error visible">{errors.consent}</span>}
                  <button type="submit" className="btn btn-primary">Submit Request</button>
                </div>
                {submitted && (
                  <div className="form-success visible" role="status">
                    Thank you! Your booking request has been received. We will contact you shortly to confirm your slot.
                  </div>
                )}
              </form>
            </div>

            <div>
              <div className="card card-sage" style={{ marginBottom: 24 }}>
                <h3>Practice Details</h3>
                <p><strong>Address:</strong><br />Arivu, 720, 8th Main Rd, next to DTDC, Dollar Layout, 3rd Phase, J. P. Nagar, Bengaluru, Karnataka 560078</p>
                <p><strong>Phone:</strong> <a href="tel:+919902591332">+91 99025 91332</a></p>
                <p><strong>WhatsApp:</strong> <a href="https://wa.me/919902591332" target="_blank" rel="noopener noreferrer">Message on WhatsApp (+91 99025 91332)</a></p>
                <p><strong>Email:</strong> <a href="mailto:arivujrp@gmail.com">arivujrp@gmail.com</a></p>
                <p style={{ marginBottom: 0 }}><strong>Working Hours:</strong> Monday – Saturday, 10:00 AM – 6:30 PM IST (By Appointment)</p>
              </div>

              <div className="callout-note" style={{ marginTop: 0, marginBottom: 24 }}>
                <strong>Crisis Support:</strong> ARIVU is not an emergency crisis service. If you or someone you know is in immediate danger, contact local emergency services (<strong>112</strong>) or a verified mental health helpline immediately: <strong>Tele-MANAS 14416 / 1800-891-4416</strong> or <strong>KIRAN 1800-599-0019</strong>.
              </div>

              <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                <iframe
                  title="ARIVU JP Nagar Bengaluru Map"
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
