import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import Lightbox from '../components/Lightbox';
import { scrollToElementWithOffset } from '../components/Layout';
import {
  GALLERY_ALBUMS,
  extractYouTubeId,
  getGalleryItems,
  getMediaContact,
  getNewsItems,
  getVideos,
} from '../data/newsGallery';

export default function MediaGalleryPage() {
  const location = useLocation();
  const [newsItems] = useState(() => getNewsItems());
  const [videos] = useState(() => getVideos());
  const [mediaContact] = useState(() => getMediaContact());
  const [galleryItems] = useState(() => getGalleryItems());

  const [albumFilter, setAlbumFilter] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        setTimeout(() => scrollToElementWithOffset(target), 60);
      }
    }
  }, [location.hash]);

  const visibleGallery =
    albumFilter === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.album === albumFilter);

  return (
    <>
      <SeoHead
        title="In News & Gallery | Arivu, Bengaluru"
        description="Press mentions, featured YouTube talks, journalist media contact, and programme photo gallery from Arivu in Bengaluru."
        canonicalPath="/news-gallery"
      />

      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">In News &amp; Gallery</span>
          </nav>
          <h1>In News &amp; Gallery</h1>
          <p className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 0 }}>
            Media mentions, featured talks, journalist enquiries, and visual moments from workshops, institutions, and community camps.
          </p>
        </div>
      </section>

      {/* Section A: In the News */}
      <section className="section bg-white" id="in-the-news">
        <div className="container">
          <span className="eyebrow">Press &amp; Publications</span>
          <h2>In the News</h2>
          <div className="grid grid-2" style={{ marginBottom: 48 }}>
            {newsItems.map((item) => (
              <article key={item.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <img
                  src={item.thumbnail || '/assets/images/corporate-coaching.svg'}
                  alt={item.headline}
                  loading="lazy"
                  style={{ width: '100%', height: 200, objectFit: 'cover' }}
                />
                <div style={{ padding: 24, display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <span className="tag" style={{ alignSelf: 'flex-start' }}>{item.outlet} · {item.date}</span>
                  <h3>{item.headline}</h3>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-footer-link"
                  >
                    Read Mention →
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Video Features (5 YouTube Videos) */}
          <span className="eyebrow eyebrow-gold">Video Features</span>
          <h2>Featured YouTube Talks</h2>
          <div className="grid grid-3" style={{ marginBottom: 48 }}>
            {videos.map((vid) => {
              const ytId = extractYouTubeId(vid.url);
              return (
                <article key={vid.id} className="card">
                  <div style={{ aspectRatio: '16/9', borderRadius: 'var(--radius-sm)', overflow: 'hidden', background: 'var(--color-sage-100)', marginBottom: 14 }}>
                    {ytId ? (
                      <iframe
                        title={vid.title}
                        src={`https://www.youtube.com/embed/${ytId}`}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, textAlign: 'center' }}>
                        <a
                          href={vid.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-sm"
                        >
                          ▶ Watch on YouTube
                        </a>
                      </div>
                    )}
                  </div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: 6 }}>{vid.title}</h3>
                  <p style={{ marginBottom: 12, fontSize: '0.92rem' }}>{vid.description}</p>
                  <a
                    href={vid.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-footer-link"
                    style={{ fontSize: '0.9rem' }}
                  >
                    Open Video →
                  </a>
                </article>
              );
            })}
          </div>

          {/* Media Contact Block for Journalists */}
          <div className="card card-sage" style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, flex: '1 1 380px' }}>
              <img
                src={mediaContact.photo || '/assets/images/jayanthi-portrait.svg'}
                alt={mediaContact.name}
                loading="lazy"
                width="84"
                height="84"
                style={{ width: 84, height: 84, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--color-sage-200)', flexShrink: 0 }}
              />
              <div>
                <span className="eyebrow" style={{ marginBottom: 6 }}>Media Contact for Journalists</span>
                <h3 style={{ marginBottom: 4 }}>{mediaContact.name}</h3>
                <p style={{ marginBottom: 0, fontSize: '0.93rem' }}>
                  For press interviews, expert commentary, or media kits, reach out directly:
                </p>
              </div>
            </div>
            <a
              href={`mailto:${mediaContact.email}?subject=Media%20Enquiry%20-%20ARIVU`}
              className="btn btn-primary"
              aria-label={`Email ${mediaContact.name} at ${mediaContact.email}`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>{mediaContact.email}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Section B: Gallery */}
      <section className="section bg-cream" id="gallery">
        <div className="container">
          <span className="eyebrow">Visual Proof</span>
          <h2>Gallery</h2>
          <p>Albums by programme type. Click any photograph to view it larger with its full caption.</p>

          <div className="filter-bar">
            <div className="filter-pills" role="group" aria-label="Filter gallery by album">
              {['All', ...GALLERY_ALBUMS].map((album) => (
                <button
                  key={album}
                  type="button"
                  className={`filter-pill${albumFilter === album ? ' active' : ''}`}
                  onClick={() => setAlbumFilter(album)}
                >
                  {album}
                </button>
              ))}
            </div>
          </div>

          <div className="gallery-grid">
            {visibleGallery.map((photo) => (
              <button
                key={photo.id}
                type="button"
                className="gallery-item"
                onClick={() =>
                  setLightboxItem({
                    src: photo.src,
                    alt: photo.title,
                    caption: `${photo.title} — ${photo.caption}`,
                  })
                }
              >
                <img src={photo.src} alt={photo.title} loading="lazy" width="640" height="400" />
                <div className="gallery-caption">
                  <span className="tag" style={{ marginBottom: 6 }}>{photo.album}</span>
                  <div style={{ fontWeight: 600, color: 'var(--color-charcoal)', marginBottom: 2 }}>{photo.title}</div>
                  <div style={{ fontSize: '0.84rem' }}>{photo.caption}</div>
                </div>
              </button>
            ))}
          </div>

          <div className="callout-note" style={{ marginTop: 32 }}>
            <strong>Consent &amp; Privacy Note:</strong> Written permission is confirmed prior to publishing any photographs of children, especially children with disabilities.
          </div>
        </div>
      </section>

      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}
