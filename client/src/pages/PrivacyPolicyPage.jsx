import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';

export default function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Arivu | Jayanthi R Prasad"
        description="Privacy Policy for ARIVU | Jayanthi R Prasad, detailing how contact information and confidentiality are protected."
        canonicalPath="/privacy-policy"
      />
      <section className="page-hero">
        <div className="container max-w-narrow">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Privacy Policy</span>
          </nav>
          <h1>Privacy Policy</h1>
          <p style={{ marginBottom: 0 }}>Effective Date: 2026 · ARIVU | Jayanthi R Prasad, Bengaluru</p>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container max-w-narrow">
          <h2>1. Information We Collect</h2>
          <p>When you submit an enquiry or booking request on this website, we collect the contact details you voluntarily provide—such as your name, email address, phone number, service preference, and message.</p>
          <h2>2. How We Use Your Information</h2>
          <p>We use your information solely to respond to your enquiries, schedule consultations or workshops, and share updates if you opt into our newsletter. We never sell or rent your personal information to third parties.</p>
          <h2>3. Clinical Confidentiality</h2>
          <p>Information shared during psychotherapy and counselling sessions is governed by strict professional confidentiality, subject only to standard legal and safety exceptions (such as imminent risk of harm to self or others).</p>
          <h2>4. Cookies &amp; Analytics</h2>
          <p>This website uses essential browser storage to remember your cookie preference. If analytics are enabled, they are used in aggregate to understand site performance without identifying individual visitors.</p>
          <h2>5. Contact for Privacy Requests</h2>
          <p>To update or delete your contact data, please email <a href="mailto:arivujrp@gmail.com">arivujrp@gmail.com</a> or call <a href="tel:+919902591332">+91 99025 91332</a>.</p>
        </div>
      </section>
    </>
  );
}
