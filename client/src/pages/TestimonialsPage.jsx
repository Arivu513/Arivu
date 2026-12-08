import { useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import { getTestimonials } from '../data/testimonials';

export default function TestimonialsPage() {
  const [testimonials] = useState(() => getTestimonials());
  const [showAll, setShowAll] = useState(false);
  const [expandedIds, setExpandedIds] = useState({});
  const visible = showAll ? testimonials : testimonials.slice(0, 9);

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <SeoHead
        title="Testimonials | Client Reflections | Arivu, Bengaluru"
        description="Client, educator, and corporate leadership testimonials for Jayanthi R Prasad at Arivu in JP Nagar, Bengaluru."
        canonicalPath="/testimonials"
      />

      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Testimonials</span>
          </nav>
          <h1>Testimonials</h1>
          <p className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 0 }}>
            Shared with consent; names withheld for confidentiality.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-3">
            {visible.map((t) => {
              const isOpen = Boolean(expandedIds[t.id]);
              return (
                <article key={t.id} className="testimonial-card">
                  <div>
                    <span className="tag">{t.tag}</span>
                    <p
                      className={`testimonial-quote${isOpen ? '' : ' testimonial-clamp-7'}`}
                      style={{ marginBottom: 10 }}
                    >
                      {t.quote}
                    </p>
                    <button
                      type="button"
                      className="testimonial-readmore-btn"
                      aria-expanded={isOpen}
                      onClick={() => toggleExpand(t.id)}
                    >
                      {isOpen ? 'Show Less ↑' : 'Read More →'}
                    </button>
                  </div>
                  <div>
                    <div className="testimonial-author">{t.author}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </article>
              );
            })}
          </div>

          {testimonials.length > 9 && (
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 24 }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setShowAll((prev) => !prev)}
              >
                {showAll ? 'Show Less' : 'Show More →'}
              </button>
            </div>
          )}

          <div className="card card-gold" style={{ marginTop: 40, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
            <div style={{ flex: '1 1 460px' }}>
              <span className="eyebrow eyebrow-gold">Google Reviews</span>
              <h2 style={{ marginBottom: 6 }}>Read Our Reviews on Google</h2>
              <p style={{ marginBottom: 0 }}>
                Arivu, 720, 8th Main Rd, next to DTDC, Dollar Layout, 3rd Phase, J. P. Nagar, Bengaluru, Karnataka 560078
              </p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Arivu%2C+720%2C+8th+Main+Rd%2C+next+to+DTDC%2C+Dollar+Layout%2C+3rd+Phase%2C+J.+P.+Nagar%2C+Bengaluru%2C+Karnataka+560078"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              View Google Reviews ★
            </a>
          </div>

          <div className="cta-strip" style={{ marginTop: 32 }}>
            <div>
              <h2>Ready to Start Your Own Journey?</h2>
              <p>Book a confidential consultation or enquire about institutional programmes.</p>
            </div>
            <Link to="/contact" className="btn btn-gold">Book a Session</Link>
          </div>
        </div>
      </section>
    </>
  );
}
