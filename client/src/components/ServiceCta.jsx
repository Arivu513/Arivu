export default function ServiceCta({
  id,
  heading = 'Ready to Connect With Us?',
  description = 'Reach out directly via email or WhatsApp and our team will respond promptly.',
  bgClass = 'bg-cream',
}) {
  return (
    <section className={`section-sm ${bgClass}`} id={id}>
      <div className="container">
        <div className="cta-strip">
          <div>
            <h2>{heading}</h2>
            <p>{description}</p>
          </div>
          <div className="btn-group">
            <a href="mailto:arivujrp@gmail.com" className="btn btn-gold">
              Email Us
            </a>
            <a
              href="https://wa.me/919902591332"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
