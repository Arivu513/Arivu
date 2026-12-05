import { useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';

const TESTIMONIALS = [
  { id: 1, category: 'therapy', tag: 'Therapy', quote: '“Working with Jayanthi helped me understand patterns I had carried for years. I always felt heard without judgment.”', author: 'A. R.', role: 'Individual Therapy Client, Bengaluru' },
  { id: 2, category: 'therapy', tag: 'Therapy', quote: '“The group therapy circle gave me a safe space to practise setting boundaries and realise I was not alone.”', author: 'N. S.', role: 'Group Therapy Participant' },
  { id: 3, category: 'schools', tag: 'Schools', quote: '“Her workshop for our faculty and students created an immediate, positive shift in how we talk about exam stress.”', author: 'Principal M. K.', role: 'Educational Institution Partner' },
  { id: 4, category: 'schools', tag: 'Schools', quote: '“Parents left the session feeling reassured and equipped with practical ways to listen to their teenagers.”', author: 'R. P.', role: 'School Counsellor, Bengaluru' },
  { id: 5, category: 'corporate', tag: 'Corporate', quote: '“Practical, deeply empathetic, and structured. Our leadership team walked away with tools we still use weekly.”', author: 'S. V.', role: 'HR Lead, Bengaluru' },
  { id: 6, category: 'corporate', tag: 'Corporate', quote: '“1:1 leadership coaching with Jayanthi gave me clarity during a high-pressure organisational transition.”', author: 'K. D.', role: 'Engineering Manager' },
];

export default function TestimonialsPage() {
  const [filter, setFilter] = useState('all');
  const visible = filter === 'all' ? TESTIMONIALS : TESTIMONIALS.filter((t) => t.category === filter);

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
          <div className="filter-bar">
            <div className="filter-pills" role="group" aria-label="Filter testimonials by service">
              {[
                { key: 'all', label: 'All' },
                { key: 'therapy', label: 'Therapy' },
                { key: 'schools', label: 'Schools' },
                { key: 'corporate', label: 'Corporate' },
              ].map((pill) => (
                <button
                  key={pill.key}
                  type="button"
                  className={`filter-pill${filter === pill.key ? ' active' : ''}`}
                  onClick={() => setFilter(pill.key)}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-3">
            {visible.map((t) => (
              <article key={t.id} className="testimonial-card">
                <div>
                  <span className="tag">{t.tag}</span>
                  <p className="testimonial-quote">{t.quote}</p>
                </div>
                <div>
                  <div className="testimonial-author">{t.author}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </article>
            ))}
          </div>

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
