import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function getScrollOffset() {
  const header = document.querySelector('.site-header');
  const tabbar = document.querySelector('.sticky-tabbar');
  let offset = header ? header.offsetHeight : 76;
  if (tabbar) offset += tabbar.offsetHeight;
  return offset + 16;
}

export function scrollToElementWithOffset(el) {
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.pageYOffset - getScrollOffset();
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: prefersReduced ? 'auto' : 'smooth',
  });
}

export default function Layout({ children }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [cookieVisible, setCookieVisible] = useState(() => !localStorage.getItem('arivu_cookie_consent'));

  // Close mobile menu and handle hash scrolling on route changes
  useEffect(() => {
    setMobileOpen(false);
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        setTimeout(() => scrollToElementWithOffset(target), 60);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const isServicesActive = ['/for-individuals', '/educational-institutions', '/for-businesses', '/leadership-programmes'].some(
    (p) => location.pathname === p || location.pathname.startsWith(`${p}/`)
  );

  const handleCookie = (value) => {
    localStorage.setItem('arivu_cookie_consent', value);
    setCookieVisible(false);
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>

      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-logo" aria-label="ARIVU Home">
            <img
              src="/assets/images/arivu-new-web (1).png"
              alt="ARIVU — See | Feel | Shine"
              style={{ width: 140, height: 'auto', maxHeight: 58, objectFit: 'contain' }}
            />
          </Link>

          <nav className="nav-desktop" aria-label="Primary Navigation">
            <ul className="nav-list">
              <li className="nav-item-dropdown">
                <button
                  type="button"
                  className={`nav-link${isServicesActive ? ' active' : ''}`}
                  style={{ background: 'none', border: 'none', cursor: 'default', fontFamily: 'inherit' }}
                  aria-haspopup="true"
                >
                  Services <span aria-hidden="true">▾</span>
                </button>
                <ul className="dropdown-menu">
                  <li><Link to="/for-individuals">For Individuals</Link></li>
                  <li><Link to="/educational-institutions">Educational Institution Programs</Link></li>
                  <li><Link to="/for-businesses">For Businesses</Link></li>
                </ul>
              </li>
              <li><Link to="/workshops-events" className={`nav-link${isActive('/workshops-events') ? ' active' : ''}`}>Workshops &amp; Events</Link></li>
              <li><Link to="/resources" className={`nav-link${isActive('/resources') || isActive('/resource-corner') ? ' active' : ''}`}>Resources</Link></li>
              <li><Link to="/news-gallery" className={`nav-link${isActive('/news-gallery') || isActive('/in-the-media') ? ' active' : ''}`}>In News &amp; Gallery</Link></li>
              <li><Link to="/testimonials" className={`nav-link${isActive('/testimonials') ? ' active' : ''}`}>Testimonials</Link></li>
              <li><Link to="/about" className={`nav-link${isActive('/about') ? ' active' : ''}`}>About Us</Link></li>
              <li><Link to="/blog" className={`nav-link${isActive('/blog') ? ' active' : ''}`}>Blog</Link></li>
            </ul>
          </nav>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>

        <nav id="mobile-nav" className={`nav-mobile${mobileOpen ? ' open' : ''}`} aria-label="Mobile Navigation">
          <ul className="nav-mobile-list">
            <li>
              <button
                type="button"
                className={`nav-mobile-link${isServicesActive ? ' active' : ''}`}
                style={{ width: '100%', fontFamily: 'inherit', cursor: 'pointer' }}
                aria-expanded={mobileServicesOpen}
                aria-controls="mobile-services-sub"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
              >
                <span>Services</span>
                <span aria-hidden="true">▾</span>
              </button>
              <ul id="mobile-services-sub" className={`nav-mobile-sub${mobileServicesOpen ? ' open' : ''}`}>
                <li><Link to="/for-individuals">For Individuals</Link></li>
                <li><Link to="/educational-institutions">Educational Institution Programs</Link></li>
                <li><Link to="/for-businesses">For Businesses</Link></li>
              </ul>
            </li>
            <li><Link to="/workshops-events" className={`nav-mobile-link${isActive('/workshops-events') ? ' active' : ''}`}>Workshops &amp; Events</Link></li>
            <li><Link to="/resources" className={`nav-mobile-link${isActive('/resources') || isActive('/resource-corner') ? ' active' : ''}`}>Resources</Link></li>
            <li><Link to="/news-gallery" className={`nav-mobile-link${isActive('/news-gallery') || isActive('/in-the-media') ? ' active' : ''}`}>In News &amp; Gallery</Link></li>
            <li><Link to="/testimonials" className={`nav-mobile-link${isActive('/testimonials') ? ' active' : ''}`}>Testimonials</Link></li>
            <li><Link to="/about" className={`nav-mobile-link${isActive('/about') ? ' active' : ''}`}>About Us</Link></li>
            <li><Link to="/blog" className={`nav-mobile-link${isActive('/blog') ? ' active' : ''}`}>Blog</Link></li>
          </ul>
        </nav>
      </header>

      <main id="main-content">{children}</main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link
                to="/"
                aria-label="ARIVU Home"
                style={{
                  display: 'inline-block',
                  background: 'var(--color-cream)',
                  padding: '8px 14px',
                  borderRadius: 'var(--radius-sm)',
                  marginBottom: 14,
                  textDecoration: 'none',
                }}
              >
                <img
                  src="/assets/images/arivu-new-web (1).png"
                  alt="ARIVU — See | Feel | Shine"
                  style={{ width: 140, height: 'auto', objectFit: 'contain' }}
                />
              </Link>
              <p><strong>See | Feel | Shine</strong></p>
              <p>Psychotherapist, counsellor, and corporate/leadership coach in JP Nagar, Bengaluru—supporting individuals, educational institutions, and organisations.</p>
            </div>
            <div>
              <h4>Quick Links</h4>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/for-individuals">For Individuals (Therapy)</Link></li>
                <li><Link to="/educational-institutions">Educational Institution Programs</Link></li>
                <li><Link to="/for-businesses">For Businesses (Leadership)</Link></li>
                <li><Link to="/workshops-events">Workshops &amp; Events</Link></li>
              </ul>
            </div>
            <div>
              <h4>Explore</h4>
              <ul className="footer-links">
                <li><Link to="/resources">Resources</Link></li>
                <li><Link to="/news-gallery">In News &amp; Gallery</Link></li>
                <li><Link to="/testimonials">Testimonials</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/blog">Blog / My Story</Link></li>
                <li><Link to="/contact">Contact / Book a Session</Link></li>
              </ul>
            </div>
            <div>
              <h4>Contact &amp; Social</h4>
              <p>Arivu, 720, 8th Main Rd, next to DTDC, Dollar Layout, 3rd Phase, J. P. Nagar, Bengaluru, Karnataka 560078</p>
              <p>
                Phone: <a href="tel:+919902591332" style={{ color: '#FBF3DF' }}>+91 99025 91332</a><br />
                WhatsApp: <a href="https://wa.me/919902591332" target="_blank" rel="noopener noreferrer" style={{ color: '#FBF3DF' }}>Chat on WhatsApp</a><br />
                Email: <a href="mailto:arivujrp@gmail.com" style={{ color: '#FBF3DF' }}>arivujrp@gmail.com</a>
              </p>
              <p>
                <a href="https://www.instagram.com/arivujrp/" target="_blank" rel="noopener noreferrer" style={{ color: '#FBF3DF', marginRight: 14 }}>Instagram</a>
                <a href="https://www.youtube.com/@ArivuJayanti" target="_blank" rel="noopener noreferrer" style={{ color: '#FBF3DF' }}>YouTube</a>
              </p>
            </div>
          </div>

          <div className="crisis-banner" role="note">
            <strong>Crisis Support:</strong> If you or someone you know is in immediate danger, contact local emergency services (<strong>112</strong>) or a verified mental health helpline immediately:
            {' '}<strong>Tele-MANAS (Govt. of India): 14416 / 1800-891-4416</strong> · <strong>KIRAN Helpline: 1800-599-0019</strong>.
          </div>

          <div className="footer-bottom">
            <span>© 2026 Arivu | Jayanthi R Prasad. All rights reserved.</span>
            <span>
              <Link to="/privacy-policy" style={{ color: '#D5DFD7', marginRight: 16 }}>Privacy Policy</Link>
              <Link to="/terms" style={{ color: '#D5DFD7' }}>Terms &amp; Disclaimer</Link>
            </span>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/919902591332"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with ARIVU on WhatsApp"
      >
        <span aria-hidden="true">💬</span> WhatsApp
      </a>

      {cookieVisible && (
        <div id="cookie-banner" className="cookie-banner visible" role="dialog" aria-label="Cookie consent">
          <p style={{ fontSize: '0.88rem', marginBottom: 12, color: 'var(--color-charcoal)' }}>
            We use essential cookies to ensure this website functions smoothly. See our <Link to="/privacy-policy">Privacy Policy</Link>.
          </p>
          <div className="btn-group">
            <button type="button" className="btn btn-primary btn-sm" onClick={() => handleCookie('accepted')}>Accept</button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleCookie('essential')}>Essential Only</button>
          </div>
        </div>
      )}
    </>
  );
}
