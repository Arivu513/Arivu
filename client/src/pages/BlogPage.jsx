import { useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import { BLOG_CATEGORIES, getBlogPosts } from '../data/blogs';

export default function BlogPage() {
  const [posts] = useState(() => getBlogPosts());
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');

  const visible = posts.filter((p) => {
    const matchesCat = filter === 'All' || p.category === filter;
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q ||
      p.heading.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });

  return (
    <>
      <SeoHead
        title="Blog & My Story | Jayanthi R Prasad | Arivu"
        description="Read Arivu's Substack articles and reflections on psychotherapy, emotional regulation, parenting, and leadership wellbeing."
        canonicalPath="/blog"
      />

      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Blog / My Story</span>
          </nav>
          <h1>Blog &amp; My Story</h1>
          <p className="max-w-narrow" style={{ marginLeft: 0, marginBottom: 0 }}>
            Personal reflections, clinical insights, and practical tools—read full essays on our Substack.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center', gap: 36 }}>
            <div>
              <img src="/assets/images/jayanthi-portrait.svg" alt="Jayanthi R Prasad, founder of Arivu" style={{ borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }} width="640" height="480" />
            </div>
            <div>
              <span className="eyebrow eyebrow-gold">My Story</span>
              <h2>Why I Founded ARIVU</h2>
              <p className="text-justify">
                “Arivu” means awareness—the quiet inner light that helps us see ourselves honestly and meet our lives with compassion. Over 10+ years of working with individuals, families, students, and leaders, I have seen how transformative it is when a person finally feels safe enough to pause, feel without shame, and rebuild from within.
              </p>
              <p className="text-justify" style={{ marginBottom: 0 }}>
                This blog connects you directly to our full essays on Substack, sharing reflections and accessible psychological tools you can bring into your daily life.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="filter-bar">
            <div className="filter-pills" role="group" aria-label="Filter blog posts by category">
              {['All', ...BLOG_CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill${filter === cat ? ' active' : ''}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <input
              type="search"
              className="search-input"
              placeholder="Search articles..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search blog articles"
            />
          </div>

          <div className="grid grid-3" id="blog-grid">
            {visible.map((post) => (
              <a
                key={post.id}
                href={post.substackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card"
                style={{ padding: 0, overflow: 'hidden', textDecoration: 'none', color: 'inherit' }}
              >
                <img
                  src={post.image || '/assets/images/workshop-session.svg'}
                  alt={post.heading}
                  loading="lazy"
                  style={{ width: '100%', height: 200, objectFit: 'cover' }}
                />
                <div style={{ padding: 24, display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <span className="tag" style={{ alignSelf: 'flex-start' }}>
                    {post.category}{post.readTime ? ` · ${post.readTime}` : ''}
                  </span>
                  <h3>{post.heading}</h3>
                  <p style={{ marginBottom: 20 }}>{post.description}</p>
                  <span className="btn btn-primary btn-sm" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
                    Read on Substack →
                  </span>
                </div>
              </a>
            ))}
          </div>

          {visible.length === 0 && (
            <p className="text-center" style={{ marginTop: 28 }}>No articles matched your search.</p>
          )}
        </div>
      </section>
    </>
  );
}
