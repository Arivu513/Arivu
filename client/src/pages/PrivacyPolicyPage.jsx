import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';

export default function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy & Disclaimer | Arivu | Jayanthi R Prasad"
        description="Privacy policy, confidentiality statement, and not-an-emergency-service disclaimer for ARIVU, Bengaluru."
        canonicalPath="/privacy"
      />
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Privacy &amp; Disclaimer</span>
          </nav>
          <h1>Privacy &amp; Disclaimer</h1>
          <p className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 0 }}>
            Effective Date: 2026 · ARIVU | Jayanthi R Prasad, Bengaluru
          </p>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-narrow" style={{ marginLeft: 0 }}>
            <h2>1. Privacy Policy</h2>
          <p>
            When you submit an enquiry, workshop registration, or resource request on this website, we collect only the contact details you voluntarily provide—such as your name, email address, phone number, enquiry category, and message.
          </p>
          <p>
            We use this information solely to respond to your enquiries, route your request to the appropriate team, schedule sessions or programmes, and share updates you have opted into. We never sell, rent, or trade your personal information to third parties.
          </p>

          <h2>2. Confidentiality Statement</h2>
          <p>
            Information shared during psychotherapy, counselling, and coaching sessions is governed by strict professional confidentiality. Details are kept private and are not disclosed without your explicit consent, subject only to standard legal and safety exceptions (such as imminent risk of harm to self or others, or where required by law).
          </p>

          <h2>3. Not an Emergency Service</h2>
          <div className="callout-note" style={{ marginBottom: 24 }}>
            <strong>Important Notice:</strong> ARIVU is not an emergency or 24/7 crisis response service. Website forms, emails, and WhatsApp messages are reviewed during regular working hours and are not monitored for urgent crises. If you or someone you know is in immediate danger or experiencing a mental health emergency, please contact local emergency services (<strong>112</strong>) or a verified crisis helpline immediately:
            {' '}<strong>Tele-MANAS (Govt. of India): 14416 / 1800-891-4416</strong> · <strong>KIRAN Helpline: 1800-599-0019</strong>.
          </div>

          <h2>4. Cookies &amp; Contact for Privacy Requests</h2>
          <p>
            This website uses essential browser storage to remember your preferences and support smooth navigation. To review, update, or request deletion of your contact data, please email{' '}
            <a href="mailto:arivujrp@gmail.com">arivujrp@gmail.com</a> or call <a href="tel:+919902591332">+91 99025 91332</a>.
          </p>
          </div>
        </div>
      </section>
    </>
  );
}
