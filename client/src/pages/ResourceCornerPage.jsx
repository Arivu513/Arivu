import { useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import { RESOURCE_AUDIENCES, RESOURCE_TYPES, getResources } from '../data/resources';
import { submitToServer } from '../data/apiSync';

const TYPE_FILTERS = ['All', ...RESOURCE_TYPES];
const AUDIENCE_FILTERS = ['All Audiences', ...RESOURCE_AUDIENCES];

function triggerTextDownload(fileName, content) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

export default function ResourceCornerPage() {
  const [resources] = useState(() => getResources());
  const [typeFilter, setTypeFilter] = useState('All');
  const [audienceFilter, setAudienceFilter] = useState('All Audiences');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  // Lead capture state for Business downloads
  const [activeLeadId, setActiveLeadId] = useState(null);
  const [leadEmail, setLeadEmail] = useState('');
  const [leadError, setLeadError] = useState('');
  const [unlockedIds, setUnlockedIds] = useState([]);

  const filtered = resources.filter((r) => {
    const matchesType = typeFilter === 'All' || r.type === typeFilter;
    const matchesAudience = audienceFilter === 'All Audiences' || r.audience === audienceFilter;
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q ||
      r.title.toLowerCase().includes(q) ||
      (r.desc && r.desc.toLowerCase().includes(q)) ||
      (r.quote && r.quote.toLowerCase().includes(q));
    return matchesType && matchesAudience && matchesQ;
  });

  const handleCopyQuote = (item) => {
    const text = `${item.quote} — ${item.author}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2200);
  };

  const handleSaveQuoteCard = (item) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="#FAF7F2"/>
      <rect x="36" y="36" width="728" height="428" rx="24" fill="#FFFFFF" stroke="#D4A34A" stroke-width="2"/>
      <text x="400" y="210" text-anchor="middle" font-family="Georgia, serif" font-size="26" fill="#2D4435">${item.quote.replace(/&/g, '&amp;')}</text>
      <text x="400" y="300" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#9C701E">${item.author}</text>
    </svg>`;
    triggerTextDownload(`${item.id}-quote.svg`, svg);
  };

  const handleBusinessDownloadSubmit = (e, item) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(leadEmail.trim())) {
      setLeadError('Please enter a valid work email address.');
      return;
    }
    setLeadError('');
    submitToServer('resource-download-lead', { email: leadEmail.trim(), resourceId: item.id, resourceTitle: item.title });
    setUnlockedIds((prev) => [...prev, item.id]);
    setActiveLeadId(null);
    setLeadEmail('');
    triggerTextDownload(item.fileName, item.downloadContent);
  };

  return (
    <>
      <SeoHead
        title="Resources | Videos, Concepts & Tools | Arivu"
        description="Session videos, psychotherapy & Transactional Analysis concepts, shareable reflections, and downloadable guides for businesses, individuals, and educators."
        canonicalPath="/resources"
      />

      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Resources</span>
          </nav>
          <h1>Resources</h1>
          <p className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 0 }}>
            Practical session videos, psychotherapy &amp; Transactional Analysis concepts, shareable reflections, and downloadable tools.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          {/* Type & Audience Filter Chips */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 28 }}>
            <div className="filter-bar" style={{ marginBottom: 0 }}>
              <div className="filter-pills" role="group" aria-label="Filter by resource type">
                {TYPE_FILTERS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`filter-pill${typeFilter === t ? ' active' : ''}`}
                    onClick={() => setTypeFilter(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <input
                type="search"
                className="search-input"
                placeholder="Search resources..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search resources"
              />
            </div>

            <div className="filter-pills" role="group" aria-label="Filter by audience">
              <span style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--color-charcoal-muted)', alignSelf: 'center', marginRight: 4 }}>
                Audience:
              </span>
              {AUDIENCE_FILTERS.map((aud) => (
                <button
                  key={aud}
                  type="button"
                  className={`filter-pill${audienceFilter === aud ? ' active' : ''}`}
                  onClick={() => setAudienceFilter(aud)}
                >
                  {aud}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-3">
            {filtered.map((item) => {
              if (item.type === 'Sayings & Reflections') {
                return (
                  <article key={item.id} className="card card-gold">
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
                      <span className="tag" style={{ marginBottom: 0 }}>{item.type}</span>
                      <span className="tag" style={{ marginBottom: 0, background: 'var(--color-white)' }}>{item.audience}</span>
                    </div>
                    <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', fontStyle: 'italic', color: 'var(--color-charcoal)', marginBottom: 10 }}>
                      {item.quote}
                    </p>
                    <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-gold-600)', marginBottom: 18 }}>
                      {item.author}
                    </p>
                    <div className="btn-group" style={{ marginTop: 'auto' }}>
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => handleSaveQuoteCard(item)}>
                        Save Quote Card
                      </button>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleCopyQuote(item)}>
                        {copiedId === item.id ? 'Copied!' : 'Copy Text'}
                      </button>
                    </div>
                  </article>
                );
              }

              if (item.type === 'Downloads') {
                const isUnlocked = !item.requiresEmail || unlockedIds.includes(item.id);
                const isPromptOpen = activeLeadId === item.id;
                return (
                  <article key={item.id} className="card card-sage">
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
                      <span className="tag" style={{ marginBottom: 0 }}>Download</span>
                      <span className="tag" style={{ marginBottom: 0, background: 'var(--color-white)' }}>{item.audience}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>

                    {isPromptOpen ? (
                      <form onSubmit={(e) => handleBusinessDownloadSubmit(e, item)} style={{ marginTop: 'auto' }} noValidate>
                        <label className="form-label" htmlFor={`lead-${item.id}`} style={{ fontSize: '0.84rem' }}>
                          Enter your work email to download:
                        </label>
                        <input
                          id={`lead-${item.id}`}
                          type="email"
                          className="form-control"
                          value={leadEmail}
                          onChange={(e) => setLeadEmail(e.target.value)}
                          placeholder="name@company.com"
                          style={{ marginBottom: 8, padding: '8px 12px' }}
                        />
                        {leadError && <span className="form-error visible" style={{ marginBottom: 8 }}>{leadError}</span>}
                        <div className="btn-group">
                          <button type="submit" className="btn btn-primary btn-sm">Unlock &amp; Download</button>
                          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setActiveLeadId(null)}>Cancel</button>
                        </div>
                      </form>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        style={{ marginTop: 'auto', alignSelf: 'flex-start' }}
                        onClick={() => {
                          if (isUnlocked) {
                            triggerTextDownload(item.fileName, item.downloadContent);
                          } else {
                            setActiveLeadId(item.id);
                            setLeadError('');
                          }
                        }}
                      >
                        {item.requiresEmail && !isUnlocked ? 'Get Business Checklist' : 'Download Guide'}
                      </button>
                    )}
                  </article>
                );
              }

              return (
                <article key={item.id} className="card">
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
                    <span className="tag" style={{ marginBottom: 0 }}>{item.type}</span>
                    <span className="tag" style={{ marginBottom: 0, background: 'var(--color-cream)' }}>{item.audience}</span>
                  </div>
                  <h3>{item.title}</h3>
                  {item.whoFor && (
                    <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-sage-700)', marginBottom: 8 }}>
                      {item.whoFor}
                    </p>
                  )}
                  <p>{item.desc}</p>
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                      style={{ marginTop: 'auto', alignSelf: 'flex-start' }}
                    >
                      Watch Video →
                    </a>
                  ) : (
                    <Link
                      to={item.to}
                      className="btn btn-secondary btn-sm"
                      style={{ marginTop: 'auto', alignSelf: 'flex-start' }}
                    >
                      Explore Concept →
                    </Link>
                  )}
                </article>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <p className="text-center" style={{ marginTop: 28 }}>
              No matching resources found. Try clearing your search or selecting another filter.
            </p>
          )}

          {/* Page Footer Disclaimer */}
          <div className="callout-note" style={{ marginTop: 40 }}>
            <strong>Disclaimer:</strong> Resources are for learning and reflection and are not a substitute for professional help.
          </div>
        </div>
      </section>
    </>
  );
}
