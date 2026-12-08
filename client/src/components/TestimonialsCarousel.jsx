import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getTestimonials } from '../data/testimonials';

export default function TestimonialsCarousel({ bgClass = 'bg-cream' }) {
  const [testimonials] = useState(() => getTestimonials());
  const [testIndex, setTestIndex] = useState(0);
  const [testPaused, setTestPaused] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(null);
  const [slidesPerView, setSlidesPerView] = useState(() => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  });

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setSlidesPerView(3);
      else if (window.innerWidth >= 768) setSlidesPerView(2);
      else setSlidesPerView(1);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const maxTestIndex = Math.max(0, testimonials.length - slidesPerView);

  useEffect(() => {
    if (testIndex > maxTestIndex) setTestIndex(0);
  }, [maxTestIndex, testIndex]);

  useEffect(() => {
    if (testPaused || activeTestimonial || maxTestIndex === 0) return undefined;
    const id = setInterval(() => {
      setTestIndex((prev) => (prev >= maxTestIndex ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(id);
  }, [testPaused, activeTestimonial, maxTestIndex]);

  useEffect(() => {
    if (!activeTestimonial) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveTestimonial(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTestimonial]);

  return (
    <section className={`section ${bgClass}`}>
      <div className="container">
        <div className="text-center max-w-narrow" style={{ marginBottom: 36 }}>
          <span className="eyebrow">Testimonials</span>
          <h2>Words of Reflection</h2>
          <p>Shared with consent; names withheld for confidentiality.</p>
        </div>

        {testimonials.length > 0 && (
          <div
            className="testimonial-carousel-viewport"
            onMouseEnter={() => setTestPaused(true)}
            onMouseLeave={() => setTestPaused(false)}
          >
            <div
              className="testimonial-carousel-track"
              style={{
                transform: `translateX(calc(-${testIndex} * ((100% + 24px) / ${slidesPerView})))`,
              }}
            >
              {testimonials.map((t) => (
                <article key={t.id} className="testimonial-card testimonial-carousel-slide">
                  <div>
                    <p className="testimonial-quote testimonial-clamp-5" style={{ marginBottom: 10 }}>
                      {t.quote}
                    </p>
                    <button
                      type="button"
                      className="testimonial-readmore-btn"
                      onClick={() => setActiveTestimonial(t)}
                    >
                      Read More →
                    </button>
                  </div>
                  <div>
                    <div className="testimonial-author">{t.author}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        <div className="btn-group" style={{ justifyContent: 'center', marginTop: 28 }}>
          <Link to="/testimonials" className="btn btn-secondary">Read More Testimonials</Link>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Arivu%2C+720%2C+8th+Main+Rd%2C+next+to+DTDC%2C+Dollar+Layout%2C+3rd+Phase%2C+J.+P.+Nagar%2C+Bengaluru%2C+Karnataka+560078"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            Google Reviews ★
          </a>
        </div>
      </div>

      {activeTestimonial && (
        <div
          className="testimonial-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Testimonial by ${activeTestimonial.author}`}
          onClick={() => setActiveTestimonial(null)}
        >
          <div className="testimonial-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="testimonial-modal-close"
              aria-label="Close testimonial"
              onClick={() => setActiveTestimonial(null)}
            >
              ×
            </button>
            {activeTestimonial.tag && (
              <span className="tag" style={{ marginBottom: 12 }}>{activeTestimonial.tag}</span>
            )}
            <p className="testimonial-quote" style={{ marginBottom: 20 }}>
              {activeTestimonial.quote}
            </p>
            <div>
              <div className="testimonial-author">{activeTestimonial.author}</div>
              <div className="testimonial-role">{activeTestimonial.role}</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
