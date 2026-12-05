import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';

export default function BlogPostPage() {
  return (
    <>
      <SeoHead
        title="What It Means to See, Feel, and Shine | Arivu Blog"
        description="How gentle self-awareness helps us meet difficult emotions without judgment and cultivate lasting wellbeing."
        canonicalPath="/blog/post"
      />

      <section className="page-hero">
        <div className="container max-w-narrow">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span>
            <Link to="/blog">Blog</Link> <span aria-hidden="true">/</span>
            <span aria-current="page">Article</span>
          </nav>
          <span className="tag">Self-Awareness · 4 min read</span>
          <h1>What It Means to See, Feel, and Shine</h1>
          <p style={{ marginBottom: 0 }}>Published on <time dateTime="2026-02-15">February 15, 2026</time> · By Jayanthi R Prasad</p>
        </div>
      </section>

      <article className="section bg-white">
        <div className="container max-w-narrow">
          <h2>1. See With Awareness</h2>
          <p>
            Many of us move through busy weeks on autopilot—responding to deadlines, family expectations, and inner criticism without pausing to ask what we are truly carrying. Seeing with awareness means noticing our thoughts and habits clearly and kindly, without harshness.
          </p>

          <h2>2. Feel With Love</h2>
          <p>
            Emotions like sadness, anger, or fear are often treated as problems to fix quickly. In psychotherapy, we learn that every emotion carries information. When we allow ourselves to feel without judgment, emotional tension softens and self-regulation becomes possible.
          </p>

          <h2>3. Shine With Joy</h2>
          <p>
            Lasting happiness is not the absence of difficulty; it is the steadiness that grows when we understand ourselves and live in alignment with our values.
          </p>

          <div style={{ margin: '32px 0', padding: '18px 0', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
            <strong>Share this article:</strong>
            <a href="https://wa.me/?text=What%20It%20Means%20to%20See%2C%20Feel%2C%20and%20Shine%20-%20https%3A%2F%2Fwww.arivujrp.in%2Fblog%2Fpost" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">WhatsApp</a>
            <a href="https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.arivujrp.in%2Fblog%2Fpost" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">LinkedIn</a>
          </div>

          <div className="card card-sage" style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 20, marginBottom: 36 }}>
            <img src="/assets/images/jayanthi-portrait.svg" alt="Jayanthi R Prasad" style={{ width: 96, height: 96, borderRadius: '50%', objectFit: 'cover' }} width="96" height="96" />
            <div style={{ flex: '1 1 260px' }}>
              <h3 style={{ marginBottom: 4 }}>Jayanthi R Prasad</h3>
              <p style={{ marginBottom: 0 }}>Psychotherapist, counsellor, and corporate/leadership coach with 10+ years of experience at ARIVU in JP Nagar, Bengaluru.</p>
            </div>
          </div>

          <h3>Related Articles</h3>
          <div className="grid grid-2" style={{ marginBottom: 36 }}>
            <article className="card">
              <span className="tag">Relationships · 5 min read</span>
              <h4>Setting Healthy Boundaries Without Guilt</h4>
              <Link to="/blog" className="card-footer-link">Back to Blog →</Link>
            </article>
            <article className="card">
              <span className="tag">Workplace · 4 min read</span>
              <h4>Preventing Burnout in High-Growth Teams</h4>
              <Link to="/blog" className="card-footer-link">Back to Blog →</Link>
            </article>
          </div>

          <div className="cta-strip">
            <div>
              <h2>Would You Like to Talk?</h2>
              <p>Book a confidential individual or group session with Jayanthi.</p>
            </div>
            <Link to="/contact" className="btn btn-gold">Book a Session</Link>
          </div>
        </div>
      </article>
    </>
  );
}
