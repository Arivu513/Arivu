import { useEffect, useState } from 'react';
import { getCredentials } from '../data/credentials';

export default function CredentialsCarousel({ bgClass = 'bg-white' }) {
  const [credentials] = useState(() => getCredentials());
  const [carouselOffset, setCarouselOffset] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || credentials.length <= 1) return undefined;
    const timer = setInterval(() => {
      setCarouselOffset((prev) => (prev + 1) % credentials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, credentials.length]);

  const visibleCount = Math.min(5, credentials.length);
  const visibleCredentials = Array.from({ length: visibleCount }, (_, i) => {
    return credentials[(carouselOffset + i) % credentials.length];
  });

  return (
    <section className={`section ${bgClass}`}>
      <div className="container">
        <div className="text-center max-w-narrow" style={{ marginBottom: 32 }}>
          <span className="eyebrow">Credentials &amp; Affiliations</span>
          <h2>Certifications, Institutions &amp; Partners</h2>
        </div>

        <div
          className="logo-carousel-wrap"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div className="logo-grid-5">
            {visibleCredentials.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="logo-card-uniform" title={item.name}>
                <div className="logo-box-uniform">
                  <img src={item.logo} alt={item.name} loading="lazy" />
                </div>
                <span className="logo-card-label">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
