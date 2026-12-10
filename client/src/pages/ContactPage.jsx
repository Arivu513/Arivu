import SeoHead from '../components/SeoHead';

export default function ContactPage() {
  return (
    <>
      <SeoHead
        title="Contact Us | Arivu, JP Nagar Bengaluru"
        description="Contact ARIVU in JP Nagar, Bengaluru for individual therapy, educational institution programmes, corporate coaching, or CSR partnerships."
        canonicalPath="/contact"
      />

      <section className="page-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 0 }}>
            Reach out directly via Email or WhatsApp, or visit our centre in JP Nagar, Bengaluru—we are here to help.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'stretch', gap: 36 }}>
            <div className="card card-sage" style={{ marginBottom: 0 }}>
              <h2 style={{ marginBottom: 16 }}>Visit or Connect</h2>
              <p>
                <strong>Address:</strong>
                <span style={{ display: 'block', paddingTop: 4 }}>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=720,+8th+Main+Road,+3rd+Phase+JP+Nagar,+Bengaluru,+Karnataka+560078"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none' }}
                  >
                    720, 8th Main Road, 3rd Phase JP Nagar, Bengaluru, Karnataka 560078
                  </a>
                </span>
              </p>
              <p>
                <strong>Phone:</strong>{' '}
                <a href="tel:+919902591332" style={{ textDecoration: 'none' }}>+91 99025 91332</a>
              </p>
              <p style={{ marginBottom: 22 }}>
                <strong>Working Hours:</strong> Monday – Saturday, 10:00 AM – 6:30 PM IST (By Appointment)
              </p>
              <div className="btn-group" style={{ marginTop: 'auto' }}>
                <a href="mailto:arivujrp@gmail.com" className="btn btn-primary btn-sm">
                  Email Us
                </a>
                <a
                  href="https://wa.me/919902591332"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)', minHeight: 340 }}>
              <iframe
                title="ARIVU JP Nagar Bengaluru Map"
                src="https://maps.google.com/maps?q=720,+8th+Main+Road,+3rd+Phase+JP+Nagar,+Bengaluru,+Karnataka+560078&z=16&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block', minHeight: 340 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
