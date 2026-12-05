import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';

export default function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms & Disclaimer | Arivu | Jayanthi R Prasad"
        description="Terms of use and clinical disclaimer for ARIVU | Jayanthi R Prasad in JP Nagar, Bengaluru."
        canonicalPath="/terms"
      />
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Terms &amp; Disclaimer</span>
          </nav>
          <h1>Terms &amp; Disclaimer</h1>
          <p className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 0 }}>Effective Date: 2026 · ARIVU | Jayanthi R Prasad, Bengaluru</p>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-narrow" style={{ marginLeft: 0 }}>
          <div className="callout-note" style={{ marginTop: 0 }}>
            <strong>Important Clinical Disclaimer:</strong> Website content is informational and not a substitute for diagnosis or treatment. Always consult a qualified healthcare or mental health professional for personalised care.
          </div>
          <h2>1. Informational Purpose</h2>
          <p>All articles, resources, videos, and descriptions on this website are provided for educational and informational purposes only and do not establish a therapist-client relationship.</p>
          <h2>2. Referrals &amp; Medical Coordination</h2>
          <p>Where psychiatric evaluation or medical care is needed, ARIVU refers to and coordinates with qualified specialists.</p>
          <h2>3. Emergency &amp; Crisis Situations</h2>
          <p>This website and its contact forms are not monitored 24/7 for emergencies. If you or someone you know is in immediate danger, contact emergency services (112) or a verified helpline such as Tele-MANAS (14416 / 1800-891-4416) or KIRAN (1800-599-0019).</p>
          <h2>4. Intellectual Property</h2>
          <p>All original text, branding, and educational materials on this site belong to ARIVU | Jayanthi R Prasad and may not be reproduced commercially without written permission.</p>
          </div>
        </div>
      </section>
    </>
  );
}
