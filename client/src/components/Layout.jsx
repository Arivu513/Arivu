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
  const [mobileMediaOpen, setMobileMediaOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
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
  const isMediaActive = isActive('/news-gallery') || isActive('/in-the-media');
  const isAdminRoute = location.pathname === '/admin' || location.pathname.startsWith('/admin/');

  const handleCookie = (value) => {
    localStorage.setItem('arivu_cookie_consent', value);
    setCookieVisible(false);
  };

  if (isAdminRoute) {
    return (
      <>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <main id="main-content">{children}</main>
      </>
    );
  }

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
                  <li><Link to="/for-businesses">For Businesses</Link></li>
                  <li><Link to="/for-individuals">For Individuals</Link></li>
                  <li><Link to="/educational-institutions">For Institutions</Link></li>
                </ul>
              </li>
              <li><Link to="/workshops-events" className={`nav-link${isActive('/workshops-events') ? ' active' : ''}`}>Workshops &amp; Events</Link></li>
              <li><Link to="/resources" className={`nav-link${isActive('/resources') || isActive('/resource-corner') ? ' active' : ''}`}>Resources</Link></li>
              <li className="nav-item-dropdown">
                <button
                  type="button"
                  className={`nav-link${isMediaActive ? ' active' : ''}`}
                  style={{ background: 'none', border: 'none', cursor: 'default', fontFamily: 'inherit' }}
                  aria-haspopup="true"
                >
                  Media <span aria-hidden="true">▾</span>
                </button>
                <ul className="dropdown-menu">
                  <li><Link to="/news-gallery#in-the-news">News</Link></li>
                  <li><Link to="/news-gallery#gallery">Gallery</Link></li>
                </ul>
              </li>
              <li><Link to="/testimonials" className={`nav-link${isActive('/testimonials') ? ' active' : ''}`}>Testimonials</Link></li>
              <li className="nav-item-dropdown">
                <button
                  type="button"
                  className={`nav-link${isActive('/about') ? ' active' : ''}`}
                  style={{ background: 'none', border: 'none', cursor: 'default', fontFamily: 'inherit' }}
                  aria-haspopup="true"
                >
                  About Us <span aria-hidden="true">▾</span>
                </button>
                <ul className="dropdown-menu">
                  <li><Link to="/about#our-story">Our Story</Link></li>
                  <li><Link to="/about#our-approach">Our Approach</Link></li>
                  <li><Link to="/about#our-board">Our Board</Link></li>
                </ul>
              </li>
              <li><Link to="/blog" className={`nav-link${isActive('/blog') ? ' active' : ''}`}>Blog</Link></li>
              <li style={{ marginLeft: 8 }}>
                <Link to="/contact" className="btn btn-primary btn-sm" style={{ textDecoration: 'none' }}>
                  Contact Us
                </Link>
              </li>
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
                <li><Link to="/for-businesses">For Businesses</Link></li>
                <li><Link to="/for-individuals">For Individuals</Link></li>
                <li><Link to="/educational-institutions">For Institutions</Link></li>
              </ul>
            </li>
            <li><Link to="/workshops-events" className={`nav-mobile-link${isActive('/workshops-events') ? ' active' : ''}`}>Workshops &amp; Events</Link></li>
            <li><Link to="/resources" className={`nav-mobile-link${isActive('/resources') || isActive('/resource-corner') ? ' active' : ''}`}>Resources</Link></li>
            <li>
              <button
                type="button"
                className={`nav-mobile-link${isMediaActive ? ' active' : ''}`}
                style={{ width: '100%', fontFamily: 'inherit', cursor: 'pointer' }}
                aria-expanded={mobileMediaOpen}
                aria-controls="mobile-media-sub"
                onClick={() => setMobileMediaOpen((prev) => !prev)}
              >
                <span>Media</span>
                <span aria-hidden="true">▾</span>
              </button>
              <ul id="mobile-media-sub" className={`nav-mobile-sub${mobileMediaOpen ? ' open' : ''}`}>
                <li><Link to="/news-gallery#in-the-news">News</Link></li>
                <li><Link to="/news-gallery#gallery">Gallery</Link></li>
              </ul>
            </li>
            <li><Link to="/testimonials" className={`nav-mobile-link${isActive('/testimonials') ? ' active' : ''}`}>Testimonials</Link></li>
            <li>
              <button
                type="button"
                className={`nav-mobile-link${isActive('/about') ? ' active' : ''}`}
                style={{ width: '100%', fontFamily: 'inherit', cursor: 'pointer' }}
                aria-expanded={mobileAboutOpen}
                aria-controls="mobile-about-sub"
                onClick={() => setMobileAboutOpen((prev) => !prev)}
              >
                <span>About Us</span>
                <span aria-hidden="true">▾</span>
              </button>
              <ul id="mobile-about-sub" className={`nav-mobile-sub${mobileAboutOpen ? ' open' : ''}`}>
                <li><Link to="/about#our-story">Our Story</Link></li>
                <li><Link to="/about#our-approach">Our Approach</Link></li>
                <li><Link to="/about#our-board">Our Board</Link></li>
              </ul>
            </li>
            <li><Link to="/blog" className={`nav-mobile-link${isActive('/blog') ? ' active' : ''}`}>Blog</Link></li>
            <li style={{ padding: '10px 16px' }}>
              <Link to="/contact" className="btn btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center', textDecoration: 'none' }}>
                Contact Us
              </Link>
            </li>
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
              <Link
                to="/for-businesses#business-enquiry"
                className="btn btn-gold btn-sm"
                style={{ marginTop: 8 }}
              >
                Request a Proposal
              </Link>
            </div>
            <div>
              <h4>Other Links</h4>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/for-individuals">For Individuals</Link></li>
                <li><Link to="/for-businesses">For Businesses</Link></li>
                <li><Link to="/educational-institutions">Educational Institutions</Link></li>
              </ul>
            </div>
            <div>
              <h4>Other Pages</h4>
              <ul className="footer-links">
                <li><Link to="/workshops-events">Workshops &amp; Events</Link></li>
                <li><Link to="/resources">Resources</Link></li>
                <li><Link to="/news-gallery">In News &amp; Gallery</Link></li>
                <li><Link to="/about">About Us</Link></li>
              </ul>
            </div>
            <div>
              <h4>Contact &amp; Social</h4>
              <p style={{ marginBottom: 12 }}>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Arivu,+720,+8th+Main+Rd,+next+to+DTDC,+Dollar+Layout,+3rd+Phase,+J.+P.+Nagar,+Bengaluru,+Karnataka+560078"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: '#EEDEE0',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'flex-start',
                    gap: 8,
                    lineHeight: 1.6,
                  }}
                  title="Open location in Google Maps"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, marginTop: 4 }}>
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>Arivu, 720, 8th Main Rd, next to DTDC, Dollar Layout, 3rd Phase, J. P. Nagar, Bengaluru, Karnataka 560078</span>
                </a>
              </p>
              <p style={{ marginBottom: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <a
                  href="tel:+919902591332"
                  style={{ color: '#FDEAE9', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>+91 99025 91332</span>
                </a>
                <a
                  href="mailto:arivujrp@gmail.com"
                  style={{ color: '#FDEAE9', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span>arivujrp@gmail.com</span>
                </a>
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                <a
                  href="https://wa.me/919902591332"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  title="Chat on WhatsApp"
                  style={{
                    color: '#FDEAE9',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '6px 11px',
                    borderRadius: 'var(--radius-pill)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    fontSize: '0.86rem',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>
                <a
                  href="https://www.instagram.com/arivujrp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Follow on Instagram"
                  style={{
                    color: '#FDEAE9',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '6px 11px',
                    borderRadius: 'var(--radius-pill)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    fontSize: '0.86rem',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                </a>
                <a
                  href="https://www.youtube.com/@ArivuJayanti"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  title="Watch on YouTube"
                  style={{
                    color: '#FDEAE9',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '6px 11px',
                    borderRadius: 'var(--radius-pill)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    fontSize: '0.86rem',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                  </svg>
                  <span>YouTube</span>
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom" style={{ alignItems: 'center' }}>
            <span>© 2026 Arivu | Jayanthi R Prasad. All rights reserved.</span>
            <span style={{ display: 'inline-flex', gap: 18, alignItems: 'center' }}>
              <Link to="/privacy" style={{ color: '#E9B7C7', textDecoration: 'none' }}>Privacy &amp; Disclaimer</Link>
              <Link to="/terms" style={{ color: '#E9B7C7', textDecoration: 'none' }}>Terms</Link>
            </span>
            <span>
              Powered by{' '}
              <a
                href="https://shankaraonline.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#FDEAE9', fontWeight: 600, textDecoration: 'none' }}
              >
                Shankaraonline.com
              </a>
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
            We use essential cookies to ensure this website functions smoothly. See our <Link to="/privacy">Privacy &amp; Disclaimer</Link>.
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
