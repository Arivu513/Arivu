import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import Lightbox from '../components/Lightbox';
import { scrollToElementWithOffset } from '../components/Layout';
import {
  getGalleryItemImages,
  getGalleryItems,
  getMediaContact,
  getNewsItems,
  getVideos,
  getYouTubeEmbedUrl,
} from '../data/newsGallery';

const GALLERY_FILTERS = ['Businesses', 'Individuals', 'Institutions'];

function matchesGalleryCategory(album, filter) {
  if (filter === 'All') return true;
  const val = (album || '').toLowerCase();
  if (filter === 'Businesses') {
    return val === 'businesses' || val.includes('corporate') || val.includes('frontline');
  }
  if (filter === 'Individuals') {
    return val === 'individuals' || val.includes('celebration') || val.includes('personal');
  }
  if (filter === 'Institutions') {
    return val === 'institutions' || val.includes('institution') || val.includes('social');
  }
  return true;
}

export default function MediaGalleryPage() {
  const location = useLocation();
  const [newsItems] = useState(() => getNewsItems());
  const [showAllNews, setShowAllNews] = useState(false);
  const [videos] = useState(() => getVideos());
  const [mediaContact] = useState(() => getMediaContact());
  const [galleryItems] = useState(() => getGalleryItems());
  const [galleryFilter, setGalleryFilter] = useState('All');

  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        setTimeout(() => scrollToElementWithOffset(target), 60);
      }
    }
  }, [location.hash]);

  const visibleNews = showAllNews ? newsItems : newsItems.slice(0, 6);
  const filteredGallery = galleryItems.filter((entry) => matchesGalleryCategory(entry.album, galleryFilter));

  const openLightbox = (imgSrc, entry, idx) => {
    setLightboxItem({
      src: imgSrc,
      alt: `${entry.title} (${idx + 1})`,
      caption: `${entry.title} — ${entry.caption}`,
    });
  };

  return (
    <>
      <SeoHead
        title="In News & Gallery | Arivu, Bengaluru"
        description="Press mentions, featured YouTube talks, journalist media contact, and programme photo gallery from Arivu in Bengaluru."
        canonicalPath="/news-gallery"
      />

      <section className="page-hero">
        <div className="container">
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
          <div className="grid grid-3" style={{ marginBottom: newsItems.length > 6 ? 20 : 48 }}>
            {visibleNews.map((item) => (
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

          {newsItems.length > 6 && (
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 48 }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setShowAllNews((prev) => !prev)}
              >
                {showAllNews ? 'Show Less' : 'See More →'}
              </button>
            </div>
          )}

          {/* Video Features (YouTube Iframes) */}
          <span className="eyebrow eyebrow-gold">Video Features</span>
          <h2>Featured YouTube Talks</h2>
          <div className="grid grid-3" style={{ marginBottom: 48 }}>
            {videos.map((vid) => {
              const embedUrl = getYouTubeEmbedUrl(vid.url);
              return (
                <article key={vid.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                  <div style={{ aspectRatio: '16/9', overflow: 'hidden', background: 'var(--color-sage-100)' }}>
                    {embedUrl ? (
                      <iframe
                        title={vid.title}
                        src={embedUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0, display: 'block' }}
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
                  <div style={{ padding: '14px 18px 18px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: 6 }}>{vid.title}</h3>
                    {vid.description && <p style={{ marginBottom: 10, fontSize: '0.92rem' }}>{vid.description}</p>}
                    <a
                      href={vid.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-footer-link"
                      style={{ fontSize: '0.9rem', marginTop: 'auto' }}
                    >
                      Open Video →
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Media Contact Block for Journalists (Sub-heading + Paragraph + Right Email Button) */}
          <div className="card card-sage" style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
            <div style={{ flex: '1 1 380px' }}>
              <span className="eyebrow" style={{ marginBottom: 8 }}>Media Contact for Journalists</span>
              <p style={{ marginBottom: 0, fontSize: '0.98rem', color: 'var(--color-charcoal)' }}>
                For press interviews, expert commentary, or media kits, reach out directly:
              </p>
            </div>
            <a
              href={`mailto:${mediaContact.email}?subject=Media%20Enquiry%20-%20ARIVU`}
              className="btn btn-primary"
              aria-label={`Email media contact at ${mediaContact.email}`}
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

      {/* Section B: Gallery (Admin-managed alternating mosaic view) */}
      <section className="section bg-cream" id="gallery">
        <div className="container">
          <span className="eyebrow" style={{ marginBottom: 18 }}>Gallery</span>

          <div className="filter-pills" role="group" aria-label="Filter gallery by service" style={{ marginBottom: 28 }}>
            {GALLERY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill${galleryFilter === cat ? ' active' : ''}`}
                onClick={() => setGalleryFilter((prev) => (prev === cat ? 'All' : cat))}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredGallery.length > 0 ? (
            filteredGallery.map((entry, entryIdx) => {
              const imgs = getGalleryItemImages(entry);

              if (imgs.length <= 2) {
                return (
                  <div key={entry.id} className="mosaic-album-block">
                    <div className="mosaic-info-tile" style={{ minHeight: 'auto', padding: 0, marginBottom: 14 }}>
                      <h3 style={{ marginBottom: entry.caption ? 6 : 0 }}>{entry.title}</h3>
                      {entry.caption && (
                        <p style={{ marginBottom: 0, fontSize: '0.94rem' }}>{entry.caption}</p>
                      )}
                    </div>
                    <div className="grid grid-2" style={{ gap: 16 }}>
                      {imgs.map((imgSrc, i) => (
                        <button
                          key={`${entry.id}-two-${i}`}
                          type="button"
                          className="mosaic-tile"
                          style={{ height: 300 }}
                          onClick={() => openLightbox(imgSrc, entry, i)}
                        >
                          <img src={imgSrc} alt={`${entry.title} (${i + 1})`} loading="lazy" />
                        </button>
                      ))}
                    </div>
                  </div>
                );
              }

              const isReversed =
                entry.layout === 'right'
                  ? true
                  : entry.layout === 'left'
                    ? false
                    : entryIdx % 2 === 1;
              const smallTop = imgs.slice(0, 2);
              const bigTop = imgs.slice(2, 4);
              const extraImgs = imgs.slice(4);

              const extraRows = [];
              for (let i = 0; i < extraImgs.length; i += 3) {
                extraRows.push(extraImgs.slice(i, i + 3));
              }

              return (
                <div key={entry.id} className="mosaic-album-block">
                  {/* Row 1: Text + 2 small images on one side, 2 big images on the opposite side */}
                  <div className={`mosaic-split-row${isReversed ? ' mosaic-reversed' : ''}`}>
                    <div className="mosaic-col-stack mosaic-primary-col">
                      <div className="mosaic-info-tile">
                        <h3 style={{ marginBottom: entry.caption ? 8 : 0 }}>{entry.title}</h3>
                        {entry.caption && (
                          <p style={{ marginBottom: 0, fontSize: '0.94rem' }}>{entry.caption}</p>
                        )}
                      </div>
                      {smallTop.length > 0 && (
                        <div className="mosaic-small-pair">
                          {smallTop.map((imgSrc, i) => (
                            <button
                              key={`${entry.id}-s-${i}`}
                              type="button"
                              className="mosaic-tile"
                              onClick={() => openLightbox(imgSrc, entry, i)}
                            >
                              <img src={imgSrc} alt={`${entry.title} (${i + 1})`} loading="lazy" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {bigTop.length > 0 && (
                      <div className="mosaic-secondary-col">
                        <div className="mosaic-big-pair">
                          {bigTop.map((imgSrc, i) => (
                            <button
                              key={`${entry.id}-b-${i}`}
                              type="button"
                              className="mosaic-tile"
                              onClick={() => openLightbox(imgSrc, entry, i + 2)}
                            >
                              <img src={imgSrc} alt={`${entry.title} (${i + 3})`} loading="lazy" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Additional Rows (6-8+ images): 1 big image on primary side + 2 small images on opposite side */}
                  {extraRows.map((chunk, chunkIdx) => {
                    const bigExtra = chunk[0];
                    const smallExtras = chunk.slice(1, 3);
                    const baseIdx = 4 + chunkIdx * 3;
                    return (
                      <div
                        key={`${entry.id}-row-${chunkIdx}`}
                        className={`mosaic-split-row${isReversed ? ' mosaic-reversed' : ''}`}
                        style={{ marginTop: 14 }}
                      >
                        <div className="mosaic-primary-col">
                          {bigExtra && (
                            <button
                              type="button"
                              className="mosaic-tile mosaic-big-single"
                              onClick={() => openLightbox(bigExtra, entry, baseIdx)}
                            >
                              <img src={bigExtra} alt={`${entry.title} (${baseIdx + 1})`} loading="lazy" />
                            </button>
                          )}
                        </div>
                        {smallExtras.length > 0 && (
                          <div className="mosaic-secondary-col">
                            <div className="mosaic-small-pair" style={{ height: '100%' }}>
                              {smallExtras.map((imgSrc, i) => (
                                <button
                                  key={`${entry.id}-ex-${chunkIdx}-${i}`}
                                  type="button"
                                  className="mosaic-tile"
                                  style={{ height: '100%', minHeight: 200 }}
                                  onClick={() => openLightbox(imgSrc, entry, baseIdx + 1 + i)}
                                >
                                  <img src={imgSrc} alt={`${entry.title} (${baseIdx + 2 + i})`} loading="lazy" />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })
          ) : (
            <div className="card bg-white text-center" style={{ padding: '32px 24px' }}>
              <p style={{ marginBottom: 0 }}>Gallery albums added from the Admin Panel will appear here in mosaic view.</p>
            </div>
          )}

          <div className="callout-note" style={{ marginTop: 32 }}>
            <strong>Consent &amp; Privacy Note:</strong> Written permission is confirmed prior to publishing any photographs of children, especially children with disabilities.
          </div>
        </div>
      </section>

      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}
