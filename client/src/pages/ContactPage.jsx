import { useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import { submitToServer } from '../data/apiSync';

const ENQUIRY_TYPES = [
  {
    value: 'Business',
    routedTo: 'Corporate & Leadership Coaching Team',
  },
  {
    value: 'Institution',
    routedTo: 'Educational Institution Programmes Team',
  },
  {
    value: 'CSR partner',
    routedTo: 'CSR & Community Outreach Team',
  },
  {
    value: 'Individual',
    routedTo: 'Individual Psychotherapy & Counselling Desk',
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    enquiryType: '',
    name: '',
    phone: '',
    email: '',
    message: '',
    consent: false,
  });
  const [errors, setErrors] = useState({});
  const [submittedInfo, setSubmittedInfo] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.enquiryType) nextErrors.enquiryType = 'Please select who you are enquiring as.';
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!form.phone.trim()) nextErrors.phone = 'Please enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = 'Please enter a valid email address.';
    if (!form.message.trim()) nextErrors.message = 'Please enter your message.';
    if (!form.consent) nextErrors.consent = 'Please provide consent to submit.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      const routeInfo = ENQUIRY_TYPES.find((t) => t.value === form.enquiryType);
      const routedTo = routeInfo ? routeInfo.routedTo : 'ARIVU Team';

      const payload = {
        enquiryType: form.enquiryType,
        routedTo,
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      };

      submitToServer('contact', payload);

      const subject = encodeURIComponent(`[ARIVU Enquiry — ${payload.enquiryType}] from ${payload.name}`);
      const body = encodeURIComponent(
        `Enquiring As: ${payload.enquiryType}\nRouted To: ${routedTo}\nName: ${payload.name}\nPhone: ${payload.phone}\nEmail: ${payload.email}\n\nMessage:\n${payload.message}`
      );
      const mailtoUrl = `mailto:arivujrp@gmail.com?subject=${subject}&body=${body}`;

      setSubmittedInfo({ ...payload, mailtoUrl });
      setForm({ enquiryType: '', name: '', phone: '', email: '', message: '', consent: false });
      window.location.href = mailtoUrl;
    } else {
      setSubmittedInfo(null);
    }
  };

  return (
    <>
      <SeoHead
        title="Contact Us | Arivu, JP Nagar Bengaluru"
        description="Contact ARIVU in JP Nagar, Bengaluru for individual therapy, educational institution programmes, corporate coaching, or CSR partnerships."
        canonicalPath="/contact"
      />

      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Contact Us</span>
          </nav>
          <h1>Contact Us</h1>
          <p className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 0 }}>
            Select how you are enquiring and send us a note—your message is routed directly to the right team at ARIVU.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'start', gap: 36 }}>
            <div className="form-card" id="contact-form">
              <h2>Send an Enquiry</h2>
              <p>Fields marked * are required. All enquiries are handled confidentially.</p>
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="form-group">
                    <span className="form-label">I am enquiring as: *</span>
                    <div className="filter-pills" role="radiogroup" aria-label="I am enquiring as" style={{ marginTop: 6 }}>
                      {ENQUIRY_TYPES.map((item) => {
                        const selected = form.enquiryType === item.value;
                        return (
                          <button
                            key={item.value}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            className={`filter-pill${selected ? ' active' : ''}`}
                            onClick={() => setForm({ ...form, enquiryType: item.value })}
                          >
                            {item.value}
                          </button>
                        );
                      })}
                    </div>
                    {errors.enquiryType && <span className="form-error visible">{errors.enquiryType}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="c-name">Name *</label>
                    <input
                      className="form-control"
                      type="text"
                      id="c-name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <span className="form-error visible">{errors.name}</span>}
                  </div>

                  <div className="form-grid form-grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="c-phone">Phone Number *</label>
                      <input
                        className="form-control"
                        type="tel"
                        id="c-phone"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        aria-invalid={Boolean(errors.phone)}
                      />
                      {errors.phone && <span className="form-error visible">{errors.phone}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="c-email">Email *</label>
                      <input
                        className="form-control"
                        type="email"
                        id="c-email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && <span className="form-error visible">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="c-message">Message *</label>
                    <textarea
                      className="form-control"
                      id="c-message"
                      rows="4"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share how we can help you..."
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && <span className="form-error visible">{errors.message}</span>}
                  </div>

                  <label className="form-checkbox">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                    />
                    <span>
                      I consent to ARIVU contacting me regarding my enquiry in accordance with the{' '}
                      <Link to="/privacy">Privacy &amp; Disclaimer</Link>. *
                    </span>
                  </label>
                  {errors.consent && <span className="form-error visible">{errors.consent}</span>}

                  <button type="submit" className="btn btn-primary">Send Message</button>
                </div>

                {submittedInfo && (
                  <div className="form-success visible" role="status" style={{ marginTop: 14 }}>
                    <p style={{ marginBottom: 8, color: 'inherit' }}>
                      Thank you, <strong>{submittedInfo.name}</strong>! Your <strong>{submittedInfo.enquiryType}</strong> enquiry has been saved and routed to the{' '}
                      <strong>{submittedInfo.routedTo}</strong>.
                    </p>
                    <a href={submittedInfo.mailtoUrl} className="btn btn-secondary btn-sm">
                      Open Email Draft to arivujrp@gmail.com
                    </a>
                  </div>
                )}
              </form>
            </div>

            <div>
              <div className="card card-sage" style={{ marginBottom: 24 }}>
                <h3>Visit or Connect</h3>
                <p>
                  <strong>Address:</strong><br />
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=720,+8th+Main+Road,+3rd+Phase+JP+Nagar,+Bengaluru,+Karnataka+560078"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none' }}
                  >
                    720, 8th Main Road, 3rd Phase JP Nagar, Bengaluru, Karnataka 560078
                  </a>
                </p>
                <p><strong>Phone:</strong> <a href="tel:+919902591332" style={{ textDecoration: 'none' }}>+91 99025 91332</a></p>
                <p><strong>WhatsApp:</strong> <a href="https://wa.me/919902591332" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>Message on WhatsApp (+91 99025 91332)</a></p>
                <p><strong>Email:</strong> <a href="mailto:arivujrp@gmail.com" style={{ textDecoration: 'none' }}>arivujrp@gmail.com</a></p>
                <p style={{ marginBottom: 0 }}><strong>Working Hours:</strong> Monday – Saturday, 10:00 AM – 6:30 PM IST (By Appointment)</p>
              </div>

              <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                <iframe
                  title="ARIVU JP Nagar Bengaluru Map"
                  src="https://maps.google.com/maps?q=720,+8th+Main+Road,+3rd+Phase+JP+Nagar,+Bengaluru,+Karnataka+560078&z=16&output=embed"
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
