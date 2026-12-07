import { useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import {
  formatReadableDate,
  getPastEvents,
  getUpcomingEvents,
  resetPastEvents,
  resetUpcomingEvents,
  savePastEvents,
  saveUpcomingEvents,
} from '../data/events';
import { getTeamMembers, resetTeamMembers, saveTeamMembers } from '../data/team';
import { getCredentials, resetCredentials, saveCredentials } from '../data/credentials';
import {
  GALLERY_ALBUMS,
  getGalleryItems,
  getMediaContact,
  getNewsItems,
  getVideos,
  resetGalleryItems,
  resetMediaContact,
  resetNewsItems,
  resetVideos,
  saveGalleryItems,
  saveMediaContact,
  saveNewsItems,
  saveVideos,
} from '../data/newsGallery';
import { BLOG_CATEGORIES, getBlogPosts, resetBlogPosts, saveBlogPosts } from '../data/blogs';
import {
  RESOURCE_AUDIENCES,
  RESOURCE_TYPES,
  getResources,
  resetResources,
  saveResources,
} from '../data/resources';
import {
  TESTIMONIAL_CATEGORIES,
  getTestimonials,
  resetTestimonials,
  saveTestimonials,
} from '../data/testimonials';

const ADMIN_PASSCODE = 'arivu2026';

const EMPTY_EVENT = {
  id: '',
  title: '',
  image: '/assets/images/workshop-session.svg',
  audience: 'Individuals',
  eventDate: '',
  date: '',
  time: '',
  mode: 'Offline',
  venue: 'Arivu, 720, 8th Main Rd, 3rd Phase, J. P. Nagar, Bengaluru',
  meetingLink: '',
  seatsLeft: '15 seats left',
  description: '',
  cardClass: 'card-sage',
};

const EMPTY_PAST_EVENT = {
  id: '',
  name: '',
  date: '',
  audience: '',
  outcome: '',
  photo1: '/assets/images/workshop-session.svg',
  photo2: '/assets/images/school-program.svg',
};

const EMPTY_EXPERT = {
  id: '',
  name: '',
  role: '',
  photo: '/assets/images/jayanthi-portrait.svg',
  qualifications: '',
  specialisations: '',
  languages: '',
  tags: ['Individuals'],
  bio: '',
};

const EMPTY_CREDENTIAL = {
  id: '',
  name: '',
  logo: '/assets/images/corporate-coaching.svg',
};

const EMPTY_NEWS = {
  id: '',
  outlet: '',
  date: '',
  headline: '',
  thumbnail: '/assets/images/corporate-coaching.svg',
  link: '',
};

const EMPTY_VIDEO = {
  id: '',
  title: '',
  description: '',
  url: '',
};

const EMPTY_GALLERY = {
  id: '',
  album: GALLERY_ALBUMS[0],
  title: '',
  caption: '',
  src: '/assets/images/workshop-session.svg',
};

const EMPTY_BLOG = {
  id: '',
  image: '/assets/images/workshop-session.svg',
  category: BLOG_CATEGORIES[0],
  readTime: '4 min read',
  heading: '',
  description: '',
  substackUrl: '',
};

const EMPTY_RESOURCE = {
  id: '',
  type: RESOURCE_TYPES[0],
  audience: RESOURCE_AUDIENCES[1],
  title: '',
  whoFor: '',
  desc: '',
  url: '',
  to: '/blog',
  quote: '',
  author: 'ARIVU · See | Feel | Shine',
  requiresEmail: false,
  fileName: 'Arivu-Resource-Guide.txt',
  downloadContent: '',
};

const EMPTY_TESTIMONIAL = {
  id: '',
  category: 'therapy',
  tag: 'Therapy',
  quote: '',
  author: '',
  role: '',
};

export default function AdminPage() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('arivu_admin_auth') === '1');
  const [passInput, setPassInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [activePageTab, setActivePageTab] = useState('workshops'); // 'workshops' | 'about'

  // Workshops & Events -> Upcoming state
  const [events, setEvents] = useState(() => getUpcomingEvents());
  const [form, setForm] = useState(EMPTY_EVENT);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  // Workshops & Events -> Past Events & Mini Case Studies state
  const [pastEvents, setPastEvents] = useState(() => getPastEvents());
  const [pastForm, setPastForm] = useState(EMPTY_PAST_EVENT);
  const [editingPastId, setEditingPastId] = useState(null);
  const [pastError, setPastError] = useState('');
  const [pastStatus, setPastStatus] = useState('');

  // About Us -> Our Experts state
  const [experts, setExperts] = useState(() => getTeamMembers());
  const [expertForm, setExpertForm] = useState(EMPTY_EXPERT);
  const [editingExpertId, setEditingExpertId] = useState(null);
  const [expertError, setExpertError] = useState('');
  const [expertStatus, setExpertStatus] = useState('');

  // About Us -> Credentials & Affiliations (Logos) state
  const [credentials, setCredentials] = useState(() => getCredentials());
  const [credForm, setCredForm] = useState(EMPTY_CREDENTIAL);
  const [editingCredId, setEditingCredId] = useState(null);
  const [credError, setCredError] = useState('');
  const [credStatus, setCredStatus] = useState('');

  // In News & Gallery -> News, Videos, Media Contact, Gallery state
  const [newsItems, setNewsItems] = useState(() => getNewsItems());
  const [newsForm, setNewsForm] = useState(EMPTY_NEWS);
  const [editingNewsId, setEditingNewsId] = useState(null);
  const [newsError, setNewsError] = useState('');
  const [newsStatus, setNewsStatus] = useState('');

  const [videos, setVideos] = useState(() => getVideos());
  const [videoForm, setVideoForm] = useState(EMPTY_VIDEO);
  const [editingVideoId, setEditingVideoId] = useState(null);
  const [videoError, setVideoError] = useState('');
  const [videoStatus, setVideoStatus] = useState('');

  const [mediaContact, setMediaContact] = useState(() => getMediaContact());
  const [contactStatus, setContactStatus] = useState('');

  const [galleryItems, setGalleryItems] = useState(() => getGalleryItems());
  const [galleryForm, setGalleryForm] = useState(EMPTY_GALLERY);
  const [editingGalleryId, setEditingGalleryId] = useState(null);
  const [galleryError, setGalleryError] = useState('');
  const [galleryStatus, setGalleryStatus] = useState('');

  // Blog -> Substack-linked posts state
  const [blogPosts, setBlogPosts] = useState(() => getBlogPosts());
  const [blogForm, setBlogForm] = useState(EMPTY_BLOG);
  const [editingBlogId, setEditingBlogId] = useState(null);
  const [blogError, setBlogError] = useState('');
  const [blogStatus, setBlogStatus] = useState('');

  // Resources state
  const [resources, setResources] = useState(() => getResources());
  const [resForm, setResForm] = useState(EMPTY_RESOURCE);
  const [editingResId, setEditingResId] = useState(null);
  const [resError, setResError] = useState('');
  const [resStatus, setResStatus] = useState('');

  // Testimonials state
  const [testimonials, setTestimonials] = useState(() => getTestimonials());
  const [testForm, setTestForm] = useState(EMPTY_TESTIMONIAL);
  const [editingTestId, setEditingTestId] = useState(null);
  const [testError, setTestError] = useState('');
  const [testStatus, setTestStatus] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (passInput === ADMIN_PASSCODE) {
      sessionStorage.setItem('arivu_admin_auth', '1');
      setAuthed(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect passcode. Please try again.');
    }
  };

  const readFileAsDataUrl = (file, onDone) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') onDone(reader.result);
    };
    reader.readAsDataURL(file);
  };

  /* --- Upcoming Workshops & Events Handlers --- */
  const handleSaveEvent = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.eventDate.trim() || !form.time.trim() || !form.description.trim()) {
      setFormError('Please fill in Title, Date, Time, and Description.');
      return;
    }
    if (form.mode === 'Offline' && !form.venue.trim()) {
      setFormError('Please enter a Venue for an Offline event.');
      return;
    }
    if (form.mode === 'Online' && !form.meetingLink.trim()) {
      setFormError('Please enter a Meeting Link for an Online event.');
      return;
    }

    setFormError('');
    const formattedDate = formatReadableDate(form.eventDate);
    const payload = { ...form, date: formattedDate };
    const updated = editingId
      ? events.map((ev) => (ev.id === editingId ? { ...payload, id: editingId } : ev))
      : [{ ...payload, id: `event-${Date.now()}` }, ...events];

    setEvents(updated);
    saveUpcomingEvents(updated);
    setStatusMsg(editingId ? 'Workshop updated and published.' : 'New workshop added and published.');
    setForm(EMPTY_EVENT);
    setEditingId(null);
  };

  const handleEditEvent = (ev) => {
    setEditingId(ev.id);
    setForm({ ...EMPTY_EVENT, ...ev });
    setStatusMsg('');
    setFormError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteEvent = (id) => {
    const updated = events.filter((ev) => ev.id !== id);
    setEvents(updated);
    saveUpcomingEvents(updated);
    if (editingId === id) {
      setEditingId(null);
      setForm(EMPTY_EVENT);
    }
    setStatusMsg('Workshop removed.');
  };

  const handleResetEvents = () => {
    setEvents(resetUpcomingEvents());
    setForm(EMPTY_EVENT);
    setEditingId(null);
    setStatusMsg('Restored default upcoming workshops.');
  };

  /* --- Past Events & Mini Case Studies Handlers --- */
  const handleSavePast = (e) => {
    e.preventDefault();
    if (!pastForm.name.trim() || !pastForm.date.trim() || !pastForm.audience.trim() || !pastForm.outcome.trim()) {
      setPastError('Please fill in Event Name, Date, Audience, and Outcome.');
      return;
    }
    setPastError('');
    const photos = [
      pastForm.photo1.trim() ? { src: pastForm.photo1.trim(), alt: pastForm.name, caption: pastForm.name } : null,
      pastForm.photo2.trim() ? { src: pastForm.photo2.trim(), alt: `${pastForm.name} photo 2`, caption: pastForm.name } : null,
    ].filter(Boolean);

    const payload = {
      id: editingPastId || `past-${Date.now()}`,
      name: pastForm.name.trim(),
      date: pastForm.date.trim(),
      audience: pastForm.audience.trim(),
      outcome: pastForm.outcome.trim(),
      photos,
    };

    const updated = editingPastId
      ? pastEvents.map((p) => (p.id === editingPastId ? payload : p))
      : [payload, ...pastEvents];

    setPastEvents(updated);
    savePastEvents(updated);
    setPastStatus(editingPastId ? 'Past event updated.' : 'Past event added.');
    setPastForm(EMPTY_PAST_EVENT);
    setEditingPastId(null);
  };

  const handleEditPast = (cs) => {
    setEditingPastId(cs.id);
    setPastForm({
      id: cs.id,
      name: cs.name || '',
      date: cs.date || '',
      audience: cs.audience || '',
      outcome: cs.outcome || '',
      photo1: cs.photos?.[0]?.src || '',
      photo2: cs.photos?.[1]?.src || '',
    });
    setPastStatus('');
    setPastError('');
  };

  const handleDeletePast = (id) => {
    const updated = pastEvents.filter((p) => p.id !== id);
    setPastEvents(updated);
    savePastEvents(updated);
    if (editingPastId === id) {
      setEditingPastId(null);
      setPastForm(EMPTY_PAST_EVENT);
    }
    setPastStatus('Past event removed.');
  };

  const handleResetPast = () => {
    setPastEvents(resetPastEvents());
    setPastForm(EMPTY_PAST_EVENT);
    setEditingPastId(null);
    setPastStatus('Restored default past case studies.');
  };

  /* --- Our Experts Handlers --- */
  const toggleExpertTag = (tag) => {
    setExpertForm((prev) => {
      const exists = prev.tags.includes(tag);
      const nextTags = exists ? prev.tags.filter((t) => t !== tag) : [...prev.tags, tag];
      return { ...prev, tags: nextTags };
    });
  };

  const handleSaveExpert = (e) => {
    e.preventDefault();
    if (!expertForm.name.trim() || !expertForm.role.trim() || !expertForm.specialisations.trim() || !expertForm.bio.trim()) {
      setExpertError('Please fill in Name, Role, Specialisations, and Bio.');
      return;
    }
    if (expertForm.tags.length === 0) {
      setExpertError('Please select at least one tag (Businesses or Individuals).');
      return;
    }

    setExpertError('');
    const updated = editingExpertId
      ? experts.map((m) => (m.id === editingExpertId ? { ...expertForm, id: editingExpertId } : m))
      : [...experts, { ...expertForm, id: `expert-${Date.now()}` }];

    setExperts(updated);
    saveTeamMembers(updated);
    setExpertStatus(editingExpertId ? 'Expert profile updated.' : 'New expert added.');
    setExpertForm(EMPTY_EXPERT);
    setEditingExpertId(null);
  };

  const handleEditExpert = (member) => {
    setEditingExpertId(member.id);
    setExpertForm({ ...EMPTY_EXPERT, ...member });
    setExpertStatus('');
    setExpertError('');
  };

  const handleDeleteExpert = (id) => {
    const updated = experts.filter((m) => m.id !== id);
    setExperts(updated);
    saveTeamMembers(updated);
    if (editingExpertId === id) {
      setEditingExpertId(null);
      setExpertForm(EMPTY_EXPERT);
    }
    setExpertStatus('Expert removed.');
  };

  const handleResetExperts = () => {
    setExperts(resetTeamMembers());
    setExpertForm(EMPTY_EXPERT);
    setEditingExpertId(null);
    setExpertStatus('Restored default team profiles.');
  };

  /* --- Credentials & Affiliations (Logos) Handlers --- */
  const handleSaveCred = (e) => {
    e.preventDefault();
    if (!credForm.name.trim() || !credForm.logo.trim()) {
      setCredError('Please enter a Name and Logo image.');
      return;
    }
    setCredError('');
    const updated = editingCredId
      ? credentials.map((c) => (c.id === editingCredId ? { ...credForm, id: editingCredId } : c))
      : [...credentials, { ...credForm, id: `cred-${Date.now()}` }];

    setCredentials(updated);
    saveCredentials(updated);
    setCredStatus(editingCredId ? 'Credential logo updated.' : 'New credential logo added.');
    setCredForm(EMPTY_CREDENTIAL);
    setEditingCredId(null);
  };

  const handleEditCred = (item) => {
    setEditingCredId(item.id);
    setCredForm({ ...EMPTY_CREDENTIAL, ...item });
    setCredStatus('');
    setCredError('');
  };

  const handleDeleteCred = (id) => {
    const updated = credentials.filter((c) => c.id !== id);
    setCredentials(updated);
    saveCredentials(updated);
    if (editingCredId === id) {
      setEditingCredId(null);
      setCredForm(EMPTY_CREDENTIAL);
    }
    setCredStatus('Credential logo removed.');
  };

  const handleResetCreds = () => {
    setCredentials(resetCredentials());
    setCredForm(EMPTY_CREDENTIAL);
    setEditingCredId(null);
    setCredStatus('Restored default credential logos.');
  };

  /* --- In News & Gallery Handlers --- */
  const handleSaveNews = (e) => {
    e.preventDefault();
    if (!newsForm.outlet.trim() || !newsForm.date.trim() || !newsForm.headline.trim() || !newsForm.link.trim()) {
      setNewsError('Please fill in Outlet, Date, Headline, and Link.');
      return;
    }
    setNewsError('');
    const updated = editingNewsId
      ? newsItems.map((n) => (n.id === editingNewsId ? { ...newsForm, id: editingNewsId } : n))
      : [{ ...newsForm, id: `news-${Date.now()}` }, ...newsItems];
    setNewsItems(updated);
    saveNewsItems(updated);
    setNewsStatus(editingNewsId ? 'News mention updated.' : 'News mention added.');
    setNewsForm(EMPTY_NEWS);
    setEditingNewsId(null);
  };

  const handleEditNews = (item) => {
    setEditingNewsId(item.id);
    setNewsForm({ ...EMPTY_NEWS, ...item });
    setNewsError('');
    setNewsStatus('');
  };

  const handleDeleteNews = (id) => {
    const updated = newsItems.filter((n) => n.id !== id);
    setNewsItems(updated);
    saveNewsItems(updated);
    if (editingNewsId === id) {
      setEditingNewsId(null);
      setNewsForm(EMPTY_NEWS);
    }
    setNewsStatus('News mention removed.');
  };

  const handleSaveVideo = (e) => {
    e.preventDefault();
    if (!videoForm.title.trim() || !videoForm.description.trim() || !videoForm.url.trim()) {
      setVideoError('Please fill in Title, Description, and YouTube URL.');
      return;
    }
    setVideoError('');
    const updated = editingVideoId
      ? videos.map((v) => (v.id === editingVideoId ? { ...videoForm, id: editingVideoId } : v))
      : [...videos, { ...videoForm, id: `vid-${Date.now()}` }];
    setVideos(updated);
    saveVideos(updated);
    setVideoStatus(editingVideoId ? 'Video updated.' : 'Video added.');
    setVideoForm(EMPTY_VIDEO);
    setEditingVideoId(null);
  };

  const handleEditVideo = (vid) => {
    setEditingVideoId(vid.id);
    setVideoForm({ ...EMPTY_VIDEO, ...vid });
    setVideoError('');
    setVideoStatus('');
  };

  const handleDeleteVideo = (id) => {
    const updated = videos.filter((v) => v.id !== id);
    setVideos(updated);
    saveVideos(updated);
    if (editingVideoId === id) {
      setEditingVideoId(null);
      setVideoForm(EMPTY_VIDEO);
    }
    setVideoStatus('Video removed.');
  };

  const handleSaveMediaContact = (e) => {
    e.preventDefault();
    saveMediaContact(mediaContact);
    setContactStatus('Journalist media contact saved.');
  };

  const handleSaveGallery = (e) => {
    e.preventDefault();
    if (!galleryForm.title.trim() || !galleryForm.caption.trim() || !galleryForm.src.trim()) {
      setGalleryError('Please fill in Title, Caption, and Photo.');
      return;
    }
    setGalleryError('');
    const updated = editingGalleryId
      ? galleryItems.map((g) => (g.id === editingGalleryId ? { ...galleryForm, id: editingGalleryId } : g))
      : [{ ...galleryForm, id: `gal-${Date.now()}` }, ...galleryItems];
    setGalleryItems(updated);
    saveGalleryItems(updated);
    setGalleryStatus(editingGalleryId ? 'Gallery photo updated.' : 'Gallery photo added.');
    setGalleryForm(EMPTY_GALLERY);
    setEditingGalleryId(null);
  };

  const handleEditGallery = (item) => {
    setEditingGalleryId(item.id);
    setGalleryForm({ ...EMPTY_GALLERY, ...item });
    setGalleryError('');
    setGalleryStatus('');
  };

  const handleDeleteGallery = (id) => {
    const updated = galleryItems.filter((g) => g.id !== id);
    setGalleryItems(updated);
    saveGalleryItems(updated);
    if (editingGalleryId === id) {
      setEditingGalleryId(null);
      setGalleryForm(EMPTY_GALLERY);
    }
    setGalleryStatus('Gallery photo removed.');
  };

  /* --- Blog (Substack) Handlers --- */
  const handleSaveBlog = (e) => {
    e.preventDefault();
    if (!blogForm.heading.trim() || !blogForm.description.trim() || !blogForm.substackUrl.trim()) {
      setBlogError('Please fill in Heading, Description, and Substack Link.');
      return;
    }
    setBlogError('');
    const updated = editingBlogId
      ? blogPosts.map((b) => (b.id === editingBlogId ? { ...blogForm, id: editingBlogId } : b))
      : [{ ...blogForm, id: `blog-${Date.now()}` }, ...blogPosts];
    setBlogPosts(updated);
    saveBlogPosts(updated);
    setBlogStatus(editingBlogId ? 'Blog post updated.' : 'Blog post added.');
    setBlogForm(EMPTY_BLOG);
    setEditingBlogId(null);
  };

  const handleEditBlog = (post) => {
    setEditingBlogId(post.id);
    setBlogForm({ ...EMPTY_BLOG, ...post });
    setBlogError('');
    setBlogStatus('');
  };

  const handleDeleteBlog = (id) => {
    const updated = blogPosts.filter((b) => b.id !== id);
    setBlogPosts(updated);
    saveBlogPosts(updated);
    if (editingBlogId === id) {
      setEditingBlogId(null);
      setBlogForm(EMPTY_BLOG);
    }
    setBlogStatus('Blog post removed.');
  };

  /* --- Resources Handlers --- */
  const handleSaveResource = (e) => {
    e.preventDefault();
    if (!resForm.title.trim()) {
      setResError('Please enter a Resource Title.');
      return;
    }
    if (resForm.type === 'Sayings & Reflections' && !resForm.quote.trim()) {
      setResError('Please enter the Quote text.');
      return;
    }
    if (resForm.type !== 'Sayings & Reflections' && !resForm.desc.trim()) {
      setResError('Please enter a short description.');
      return;
    }
    setResError('');
    const updated = editingResId
      ? resources.map((r) => (r.id === editingResId ? { ...resForm, id: editingResId } : r))
      : [{ ...resForm, id: `res-${Date.now()}` }, ...resources];
    setResources(updated);
    saveResources(updated);
    setResStatus(editingResId ? 'Resource updated.' : 'Resource added.');
    setResForm(EMPTY_RESOURCE);
    setEditingResId(null);
  };

  const handleEditResource = (item) => {
    setEditingResId(item.id);
    setResForm({ ...EMPTY_RESOURCE, ...item });
    setResError('');
    setResStatus('');
  };

  const handleDeleteResource = (id) => {
    const updated = resources.filter((r) => r.id !== id);
    setResources(updated);
    saveResources(updated);
    if (editingResId === id) {
      setEditingResId(null);
      setResForm(EMPTY_RESOURCE);
    }
    setResStatus('Resource removed.');
  };

  /* --- Testimonials Handlers --- */
  const handleSaveTestimonial = (e) => {
    e.preventDefault();
    if (!testForm.quote.trim() || !testForm.author.trim() || !testForm.role.trim()) {
      setTestError('Please fill in Quote, Author, and Role.');
      return;
    }
    setTestError('');
    const catObj = TESTIMONIAL_CATEGORIES.find((c) => c.value === testForm.category);
    const payload = {
      ...testForm,
      tag: catObj ? catObj.label : 'Therapy',
      quote: testForm.quote.trim(),
      author: testForm.author.trim(),
      role: testForm.role.trim(),
    };
    const updated = editingTestId
      ? testimonials.map((t) => (t.id === editingTestId ? { ...payload, id: editingTestId } : t))
      : [{ ...payload, id: `test-${Date.now()}` }, ...testimonials];
    setTestimonials(updated);
    saveTestimonials(updated);
    setTestStatus(editingTestId ? 'Testimonial updated.' : 'New testimonial added.');
    setTestForm(EMPTY_TESTIMONIAL);
    setEditingTestId(null);
  };

  const handleEditTestimonial = (item) => {
    setEditingTestId(item.id);
    setTestForm({ ...EMPTY_TESTIMONIAL, ...item });
    setTestError('');
    setTestStatus('');
  };

  const handleDeleteTestimonial = (id) => {
    const updated = testimonials.filter((t) => t.id !== id);
    setTestimonials(updated);
    saveTestimonials(updated);
    if (editingTestId === id) {
      setEditingTestId(null);
      setTestForm(EMPTY_TESTIMONIAL);
    }
    setTestStatus('Testimonial removed.');
  };

  const handleResetTestimonials = () => {
    setTestimonials(resetTestimonials());
    setTestForm(EMPTY_TESTIMONIAL);
    setEditingTestId(null);
    setTestStatus('Restored default testimonials.');
  };

  const todayIso = new Date().toISOString().slice(0, 10);

  return (
    <>
      <SeoHead
        title="Admin Panel | Arivu"
        description="Manage page content for Workshops & Events and About Us on Arivu."
        canonicalPath="/admin"
      />

      <section className="page-hero">
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Admin Panel</span>
            </nav>
            <h1>Arivu Content Admin</h1>
            <p style={{ marginBottom: 0 }}>Content entries organised by page.</p>
          </div>
          <div className="btn-group">
            <Link to="/workshops-events" className="btn btn-secondary btn-sm">Workshops &amp; Events →</Link>
            <Link to="/about" className="btn btn-secondary btn-sm">About Us →</Link>
            <Link to="/news-gallery" className="btn btn-secondary btn-sm">In News &amp; Gallery →</Link>
            <Link to="/blog" className="btn btn-secondary btn-sm">Blog →</Link>
            <Link to="/resources" className="btn btn-secondary btn-sm">Resources →</Link>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          {!authed ? (
            <div className="max-w-narrow">
              <div className="form-card">
                <h2>Admin Sign In</h2>
                <p>Enter your admin passcode to manage site content. (Default demo passcode: <code>arivu2026</code>)</p>
                <form onSubmit={handleLogin} className="form-grid">
                  <div className="form-group">
                    <label className="form-label" htmlFor="admin-pass">Passcode</label>
                    <input
                      id="admin-pass"
                      type="password"
                      className="form-control"
                      value={passInput}
                      onChange={(e) => setPassInput(e.target.value)}
                      placeholder="Enter passcode"
                    />
                    {authError && <span className="form-error visible">{authError}</span>}
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ justifySelf: 'start' }}>Sign In</button>
                </form>
              </div>
            </div>
          ) : (
            <>
              {/* Page-Level Tabs */}
              <div className="filter-pills" style={{ marginBottom: 32, paddingBottom: 16, borderBottom: '1px solid var(--color-border)' }} role="tablist" aria-label="Admin pages">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePageTab === 'workshops'}
                  className={`filter-pill${activePageTab === 'workshops' ? ' active' : ''}`}
                  onClick={() => setActivePageTab('workshops')}
                >
                  Page: Workshops &amp; Events (Upcoming &amp; Past)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePageTab === 'about'}
                  className={`filter-pill${activePageTab === 'about' ? ' active' : ''}`}
                  onClick={() => setActivePageTab('about')}
                >
                  Page: About Us (Experts &amp; Credentials)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePageTab === 'news'}
                  className={`filter-pill${activePageTab === 'news' ? ' active' : ''}`}
                  onClick={() => setActivePageTab('news')}
                >
                  Page: In News &amp; Gallery
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePageTab === 'blog'}
                  className={`filter-pill${activePageTab === 'blog' ? ' active' : ''}`}
                  onClick={() => setActivePageTab('blog')}
                >
                  Page: Blog ({blogPosts.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePageTab === 'resources'}
                  className={`filter-pill${activePageTab === 'resources' ? ' active' : ''}`}
                  onClick={() => setActivePageTab('resources')}
                >
                  Page: Resources ({resources.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePageTab === 'testimonials'}
                  className={`filter-pill${activePageTab === 'testimonials' ? ' active' : ''}`}
                  onClick={() => setActivePageTab('testimonials')}
                >
                  Page: Testimonials ({testimonials.length})
                </button>
              </div>

              {activePageTab === 'workshops' && (
                /* ==================== PAGE 1: WORKSHOPS & EVENTS (2 SEPARATE SECTIONS) ==================== */
                <div style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
                  {/* Section 1: Upcoming Workshops & Events */}
                  <div>
                    <div style={{ marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid var(--color-border)' }}>
                      <span className="eyebrow eyebrow-gold">Workshops &amp; Events · Section 1</span>
                      <h2 style={{ marginBottom: 4 }}>Upcoming Workshops &amp; Events</h2>
                      <p style={{ marginBottom: 0 }}>
                        Events whose date passes automatically move into <strong>Past Events &amp; Mini Case Studies</strong> and disappear from the registration form.
                      </p>
                    </div>

                    <div className="grid grid-2" style={{ alignItems: 'start', gap: 32 }}>
                      <div className="form-card">
                        <h3>{editingId ? 'Edit Upcoming Workshop' : 'Add Upcoming Workshop'}</h3>
                        <form onSubmit={handleSaveEvent} className="form-grid" noValidate>
                          <div className="form-group">
                            <label className="form-label" htmlFor="ev-title">Title *</label>
                            <input id="ev-title" type="text" className="form-control" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g., Emotional Regulation & Mindful Resilience" />
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="ev-image-url">Event Image (URL or Upload)</label>
                            <input id="ev-image-url" type="text" className="form-control" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
                            <input type="file" accept="image/*" onChange={(e) => readFileAsDataUrl(e.target.files?.[0], (url) => setForm((p) => ({ ...p, image: url })))} style={{ marginTop: 6, fontSize: '0.88rem' }} />
                          </div>
                          <div className="form-grid form-grid-2">
                            <div className="form-group">
                              <label className="form-label" htmlFor="ev-date">Event Date *</label>
                              <input id="ev-date" type="date" className="form-control" value={form.eventDate} onChange={(e) => setForm({ ...form, eventDate: e.target.value })} />
                            </div>
                            <div className="form-group">
                              <label className="form-label" htmlFor="ev-time">Time *</label>
                              <input id="ev-time" type="text" className="form-control" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} placeholder="e.g., 10:00 AM – 12:30 PM IST" />
                            </div>
                          </div>
                          <div className="form-grid form-grid-2">
                            <div className="form-group">
                              <label className="form-label" htmlFor="ev-mode">Mode (Offline / Online) *</label>
                              <select id="ev-mode" className="form-control" value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}>
                                <option value="Offline">Offline</option>
                                <option value="Online">Online</option>
                              </select>
                            </div>
                            <div className="form-group">
                              <label className="form-label" htmlFor="ev-audience">Audience *</label>
                              <select id="ev-audience" className="form-control" value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })}>
                                <option value="Individuals">Individuals</option>
                                <option value="Businesses">Businesses</option>
                                <option value="Institutions">Institutions</option>
                                <option value="CSR">CSR</option>
                              </select>
                            </div>
                          </div>
                          {form.mode === 'Offline' ? (
                            <div className="form-group">
                              <label className="form-label" htmlFor="ev-venue">Venue (Offline) *</label>
                              <input id="ev-venue" type="text" className="form-control" value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} />
                            </div>
                          ) : (
                            <div className="form-group">
                              <label className="form-label" htmlFor="ev-link">Meeting Link (Online) *</label>
                              <input id="ev-link" type="url" className="form-control" value={form.meetingLink} onChange={(e) => setForm({ ...form, meetingLink: e.target.value })} placeholder="https://meet.google.com/..." />
                            </div>
                          )}
                          <div className="form-grid form-grid-2">
                            <div className="form-group">
                              <label className="form-label" htmlFor="ev-seats">Seats Left</label>
                              <input id="ev-seats" type="text" className="form-control" value={form.seatsLeft} onChange={(e) => setForm({ ...form, seatsLeft: e.target.value })} />
                            </div>
                            <div className="form-group">
                              <label className="form-label" htmlFor="ev-theme">Card Style</label>
                              <select id="ev-theme" className="form-control" value={form.cardClass} onChange={(e) => setForm({ ...form, cardClass: e.target.value })}>
                                <option value="card-sage">Sage</option>
                                <option value="card-gold">Gold</option>
                                <option value="card-lavender">Lavender</option>
                              </select>
                            </div>
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="ev-desc">Short 2-Line Description *</label>
                            <textarea id="ev-desc" rows="3" className="form-control" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                          </div>
                          {formError && <span className="form-error visible">{formError}</span>}
                          {statusMsg && <div className="form-success visible" role="status">{statusMsg}</div>}
                          <div className="btn-group">
                            <button type="submit" className="btn btn-primary">{editingId ? 'Save Changes' : 'Add Workshop'}</button>
                            {editingId && (
                              <button type="button" className="btn btn-secondary" onClick={() => { setEditingId(null); setForm(EMPTY_EVENT); }}>Cancel Edit</button>
                            )}
                          </div>
                        </form>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                          <h3 style={{ margin: 0 }}>Managed Events ({events.length})</h3>
                          <button type="button" className="btn btn-secondary btn-sm" onClick={handleResetEvents}>Reset Defaults</button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                          {events.map((ev) => {
                            const isPast = ev.eventDate && ev.eventDate < todayIso;
                            return (
                              <article key={ev.id} className="card" style={{ padding: 18 }}>
                                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                                  <img src={ev.image} alt={ev.title} style={{ width: 92, height: 68, borderRadius: 'var(--radius-sm)', objectFit: 'cover', flexShrink: 0 }} />
                                  <div style={{ flex: '1 1 200px' }}>
                                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                                      <span className="tag" style={{ marginBottom: 0 }}>{ev.audience} · {ev.mode}</span>
                                      {isPast && (
                                        <span className="tag" style={{ marginBottom: 0, background: 'var(--color-gold-100)', color: 'var(--color-gold-600)' }}>
                                          Date Passed → Auto in Past Events
                                        </span>
                                      )}
                                    </div>
                                    <h4 style={{ marginBottom: 4 }}>{ev.title}</h4>
                                    <p style={{ fontSize: '0.86rem', marginBottom: 8 }}>{ev.date} · {ev.time}</p>
                                    <div className="btn-group">
                                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEditEvent(ev)}>Edit</button>
                                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleDeleteEvent(ev.id)}>Delete</button>
                                    </div>
                                  </div>
                                </div>
                              </article>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Past Events & Mini Case Studies */}
                  <div>
                    <div style={{ marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid var(--color-border)' }}>
                      <span className="eyebrow">Workshops &amp; Events · Section 2</span>
                      <h2 style={{ marginBottom: 4 }}>Past Events &amp; Mini Case Studies</h2>
                      <p style={{ marginBottom: 0 }}>Add or enhance past event case studies with outcomes and photos.</p>
                    </div>

                    <div className="grid grid-2" style={{ alignItems: 'start', gap: 32 }}>
                      <div className="form-card">
                        <h3>{editingPastId ? 'Edit Past Event Case Study' : 'Add Past Event Case Study'}</h3>
                        <form onSubmit={handleSavePast} className="form-grid" noValidate>
                          <div className="form-group">
                            <label className="form-label" htmlFor="past-name">Event Name *</label>
                            <input id="past-name" type="text" className="form-control" value={pastForm.name} onChange={(e) => setPastForm({ ...pastForm, name: e.target.value })} placeholder="e.g., Summer Camp at Karnataka Spastics Society" />
                          </div>
                          <div className="form-grid form-grid-2">
                            <div className="form-group">
                              <label className="form-label" htmlFor="past-date">Date *</label>
                              <input id="past-date" type="text" className="form-control" value={pastForm.date} onChange={(e) => setPastForm({ ...pastForm, date: e.target.value })} placeholder="e.g., May 2025" />
                            </div>
                            <div className="form-group">
                              <label className="form-label" htmlFor="past-aud">Audience *</label>
                              <input id="past-aud" type="text" className="form-control" value={pastForm.audience} onChange={(e) => setPastForm({ ...pastForm, audience: e.target.value })} placeholder="e.g., Institutions · College Students" />
                            </div>
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="past-outcome">One-Line Outcome *</label>
                            <textarea id="past-outcome" rows="3" className="form-control" value={pastForm.outcome} onChange={(e) => setPastForm({ ...pastForm, outcome: e.target.value })} placeholder="Key outcome or impact from this event..." />
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="past-p1">Photo 1 (URL or Upload)</label>
                            <input id="past-p1" type="text" className="form-control" value={pastForm.photo1} onChange={(e) => setPastForm({ ...pastForm, photo1: e.target.value })} />
                            <input type="file" accept="image/*" onChange={(e) => readFileAsDataUrl(e.target.files?.[0], (url) => setPastForm((p) => ({ ...p, photo1: url })))} style={{ marginTop: 6, fontSize: '0.88rem' }} />
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="past-p2">Photo 2 (URL or Upload)</label>
                            <input id="past-p2" type="text" className="form-control" value={pastForm.photo2} onChange={(e) => setPastForm({ ...pastForm, photo2: e.target.value })} />
                            <input type="file" accept="image/*" onChange={(e) => readFileAsDataUrl(e.target.files?.[0], (url) => setPastForm((p) => ({ ...p, photo2: url })))} style={{ marginTop: 6, fontSize: '0.88rem' }} />
                          </div>
                          {pastError && <span className="form-error visible">{pastError}</span>}
                          {pastStatus && <div className="form-success visible" role="status">{pastStatus}</div>}
                          <div className="btn-group">
                            <button type="submit" className="btn btn-primary">{editingPastId ? 'Save Past Event' : 'Add Past Event'}</button>
                            {editingPastId && (
                              <button type="button" className="btn btn-secondary" onClick={() => { setEditingPastId(null); setPastForm(EMPTY_PAST_EVENT); }}>Cancel Edit</button>
                            )}
                          </div>
                        </form>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                          <h3 style={{ margin: 0 }}>Published Case Studies ({pastEvents.length})</h3>
                          <button type="button" className="btn btn-secondary btn-sm" onClick={handleResetPast}>Reset Defaults</button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                          {pastEvents.map((cs) => (
                            <article key={cs.id} className="card" style={{ padding: 18 }}>
                              <span className="tag" style={{ marginBottom: 6 }}>{cs.date} · {cs.audience}</span>
                              <h4 style={{ marginBottom: 6 }}>{cs.name}</h4>
                              <p style={{ fontSize: '0.86rem', marginBottom: 10 }}>{cs.outcome}</p>
                              <div className="btn-group">
                                <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEditPast(cs)}>Edit</button>
                                <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleDeletePast(cs.id)}>Delete</button>
                              </div>
                            </article>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activePageTab === 'about' && (
                /* ==================== PAGE 2: ABOUT US (2 SEPARATE SECTIONS) ==================== */
                <div style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
                  {/* About Us Section A: Our Experts */}
                  <div>
                    <div style={{ marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid var(--color-border)' }}>
                      <span className="eyebrow">About Us · Section 1</span>
                      <h2 style={{ marginBottom: 4 }}>Our Experts / Team</h2>
                      <p style={{ marginBottom: 0 }}>Displayed in a 2-column grid on the About Us page (and previewed on Home).</p>
                    </div>

                    <div className="grid grid-2" style={{ alignItems: 'start', gap: 32 }}>
                      <div className="form-card">
                        <h3>{editingExpertId ? 'Edit Expert Profile' : 'Add New Expert'}</h3>
                        <form onSubmit={handleSaveExpert} className="form-grid" noValidate>
                          <div className="form-grid form-grid-2">
                            <div className="form-group">
                              <label className="form-label" htmlFor="exp-name">Full Name *</label>
                              <input id="exp-name" type="text" className="form-control" value={expertForm.name} onChange={(e) => setExpertForm({ ...expertForm, name: e.target.value })} />
                            </div>
                            <div className="form-group">
                              <label className="form-label" htmlFor="exp-role">Role / Title *</label>
                              <input id="exp-role" type="text" className="form-control" value={expertForm.role} onChange={(e) => setExpertForm({ ...expertForm, role: e.target.value })} />
                            </div>
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="exp-photo">Photo (URL or Upload)</label>
                            <input id="exp-photo" type="text" className="form-control" value={expertForm.photo} onChange={(e) => setExpertForm({ ...expertForm, photo: e.target.value })} />
                            <input type="file" accept="image/*" onChange={(e) => readFileAsDataUrl(e.target.files?.[0], (url) => setExpertForm((p) => ({ ...p, photo: url })))} style={{ marginTop: 6, fontSize: '0.88rem' }} />
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="exp-qual">Qualifications &amp; Certifications</label>
                            <input id="exp-qual" type="text" className="form-control" value={expertForm.qualifications} onChange={(e) => setExpertForm({ ...expertForm, qualifications: e.target.value })} />
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="exp-spec">Specialisations *</label>
                            <input id="exp-spec" type="text" className="form-control" value={expertForm.specialisations} onChange={(e) => setExpertForm({ ...expertForm, specialisations: e.target.value })} />
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="exp-lang">Languages</label>
                            <input id="exp-lang" type="text" className="form-control" value={expertForm.languages} onChange={(e) => setExpertForm({ ...expertForm, languages: e.target.value })} />
                          </div>
                          <div className="form-group">
                            <span className="form-label">Tags *</span>
                            <div style={{ display: 'flex', gap: 18, marginTop: 4 }}>
                              {['Individuals', 'Businesses'].map((tag) => (
                                <label key={tag} className="form-checkbox">
                                  <input type="checkbox" checked={expertForm.tags.includes(tag)} onChange={() => toggleExpertTag(tag)} />
                                  <span>{tag}</span>
                                </label>
                              ))}
                            </div>
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="exp-bio">Short Bio (60–80 words) *</label>
                            <textarea id="exp-bio" rows="4" className="form-control" value={expertForm.bio} onChange={(e) => setExpertForm({ ...expertForm, bio: e.target.value })} />
                          </div>
                          {expertError && <span className="form-error visible">{expertError}</span>}
                          {expertStatus && <div className="form-success visible" role="status">{expertStatus}</div>}
                          <div className="btn-group">
                            <button type="submit" className="btn btn-primary">{editingExpertId ? 'Save Expert' : 'Add Expert'}</button>
                            {editingExpertId && (
                              <button type="button" className="btn btn-secondary" onClick={() => { setEditingExpertId(null); setExpertForm(EMPTY_EXPERT); }}>Cancel Edit</button>
                            )}
                          </div>
                        </form>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                          <h3 style={{ margin: 0 }}>Published Experts ({experts.length})</h3>
                          <button type="button" className="btn btn-secondary btn-sm" onClick={handleResetExperts}>Reset Defaults</button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                          {experts.map((m) => (
                            <article key={m.id} className="card" style={{ padding: 18 }}>
                              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                                <img src={m.photo} alt={m.name} style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
                                <div style={{ flex: '1 1 200px' }}>
                                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
                                    {m.tags.map((t) => <span key={t} className="tag" style={{ marginBottom: 0 }}>{t}</span>)}
                                  </div>
                                  <h4 style={{ marginBottom: 2 }}>{m.name}</h4>
                                  <p style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--color-sage-700)', marginBottom: 8 }}>{m.role}</p>
                                  <div className="btn-group">
                                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEditExpert(m)}>Edit</button>
                                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleDeleteExpert(m.id)}>Delete</button>
                                  </div>
                                </div>
                              </div>
                            </article>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* About Us Section B: Credentials & Affiliations (Logos) */}
                  <div>
                    <div style={{ marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid var(--color-border)' }}>
                      <span className="eyebrow eyebrow-gold">About Us · Section 2</span>
                      <h2 style={{ marginBottom: 4 }}>Credentials &amp; Affiliations (Logos)</h2>
                      <p style={{ marginBottom: 0 }}>Displayed in a 5-column uniform-size logo carousel (5000ms auto-scroll, pauses on hover) on the About Us page.</p>
                    </div>

                    <div className="grid grid-2" style={{ alignItems: 'start', gap: 32 }}>
                      <div className="form-card">
                        <h3>{editingCredId ? 'Edit Credential / Logo' : 'Add Credential / Affiliation Logo'}</h3>
                        <form onSubmit={handleSaveCred} className="form-grid" noValidate>
                          <div className="form-group">
                            <label className="form-label" htmlFor="cred-name">Organisation / Certification Name *</label>
                            <input id="cred-name" type="text" className="form-control" value={credForm.name} onChange={(e) => setCredForm({ ...credForm, name: e.target.value })} placeholder="e.g., M.S. Ramaiah Institutions" />
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="cred-logo">Logo Image (URL or Upload) *</label>
                            <input id="cred-logo" type="text" className="form-control" value={credForm.logo} onChange={(e) => setCredForm({ ...credForm, logo: e.target.value })} placeholder="/assets/images/logo.png" />
                            <input type="file" accept="image/*" onChange={(e) => readFileAsDataUrl(e.target.files?.[0], (url) => setCredForm((p) => ({ ...p, logo: url })))} style={{ marginTop: 6, fontSize: '0.88rem' }} />
                          </div>
                          {credForm.logo && (
                            <div style={{ padding: 12, border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', background: 'var(--color-cream)', textAlign: 'center' }}>
                              <img src={credForm.logo} alt="Preview" style={{ maxWidth: 160, maxHeight: 60, objectFit: 'contain', margin: '0 auto' }} />
                            </div>
                          )}
                          {credError && <span className="form-error visible">{credError}</span>}
                          {credStatus && <div className="form-success visible" role="status">{credStatus}</div>}
                          <div className="btn-group">
                            <button type="submit" className="btn btn-primary">{editingCredId ? 'Save Logo' : 'Add Logo'}</button>
                            {editingCredId && (
                              <button type="button" className="btn btn-secondary" onClick={() => { setEditingCredId(null); setCredForm(EMPTY_CREDENTIAL); }}>Cancel Edit</button>
                            )}
                          </div>
                        </form>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                          <h3 style={{ margin: 0 }}>Published Logos ({credentials.length})</h3>
                          <button type="button" className="btn btn-secondary btn-sm" onClick={handleResetCreds}>Reset Defaults</button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                          {credentials.map((item) => (
                            <article key={item.id} className="card" style={{ padding: 16 }}>
                              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                                  <div style={{ width: 96, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-cream)', borderRadius: 'var(--radius-sm)', padding: 6, border: '1px solid var(--color-border)' }}>
                                    <img src={item.logo} alt={item.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                                  </div>
                                  <strong>{item.name}</strong>
                                </div>
                                <div className="btn-group">
                                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEditCred(item)}>Edit</button>
                                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleDeleteCred(item.id)}>Delete</button>
                                </div>
                              </div>
                            </article>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activePageTab === 'news' && (
                /* ==================== PAGE 3: IN NEWS & GALLERY (4 SEPARATE SECTIONS) ==================== */
                <div style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
                  {/* Section 1: News Mentions */}
                  <div>
                    <div style={{ marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid var(--color-border)' }}>
                      <span className="eyebrow">In News &amp; Gallery · Section 1</span>
                      <h2 style={{ marginBottom: 4 }}>In the News (Press Mentions)</h2>
                    </div>
                    <div className="grid grid-2" style={{ alignItems: 'start', gap: 32 }}>
                      <div className="form-card">
                        <h3>{editingNewsId ? 'Edit News Mention' : 'Add News Mention'}</h3>
                        <form onSubmit={handleSaveNews} className="form-grid" noValidate>
                          <div className="form-grid form-grid-2">
                            <div className="form-group">
                              <label className="form-label" htmlFor="news-outlet">Outlet *</label>
                              <input id="news-outlet" type="text" className="form-control" value={newsForm.outlet} onChange={(e) => setNewsForm({ ...newsForm, outlet: e.target.value })} placeholder="e.g., Deccan Herald" />
                            </div>
                            <div className="form-group">
                              <label className="form-label" htmlFor="news-date">Date *</label>
                              <input id="news-date" type="text" className="form-control" value={newsForm.date} onChange={(e) => setNewsForm({ ...newsForm, date: e.target.value })} placeholder="e.g., March 2025" />
                            </div>
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="news-headline">Headline *</label>
                            <input id="news-headline" type="text" className="form-control" value={newsForm.headline} onChange={(e) => setNewsForm({ ...newsForm, headline: e.target.value })} />
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="news-link">Article Link *</label>
                            <input id="news-link" type="url" className="form-control" value={newsForm.link} onChange={(e) => setNewsForm({ ...newsForm, link: e.target.value })} placeholder="https://..." />
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="news-thumb">Thumbnail (URL or Upload)</label>
                            <input id="news-thumb" type="text" className="form-control" value={newsForm.thumbnail} onChange={(e) => setNewsForm({ ...newsForm, thumbnail: e.target.value })} />
                            <input type="file" accept="image/*" onChange={(e) => readFileAsDataUrl(e.target.files?.[0], (url) => setNewsForm((p) => ({ ...p, thumbnail: url })))} style={{ marginTop: 6, fontSize: '0.88rem' }} />
                          </div>
                          {newsError && <span className="form-error visible">{newsError}</span>}
                          {newsStatus && <div className="form-success visible" role="status">{newsStatus}</div>}
                          <div className="btn-group">
                            <button type="submit" className="btn btn-primary">{editingNewsId ? 'Save Mention' : 'Add Mention'}</button>
                            {editingNewsId && <button type="button" className="btn btn-secondary" onClick={() => { setEditingNewsId(null); setNewsForm(EMPTY_NEWS); }}>Cancel</button>}
                          </div>
                        </form>
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                          <h3 style={{ margin: 0 }}>Published Mentions ({newsItems.length})</h3>
                          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setNewsItems(resetNewsItems())}>Reset Defaults</button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                          {newsItems.map((n) => (
                            <article key={n.id} className="card" style={{ padding: 16 }}>
                              <span className="tag" style={{ marginBottom: 6 }}>{n.outlet} · {n.date}</span>
                              <h4 style={{ marginBottom: 8 }}>{n.headline}</h4>
                              <div className="btn-group">
                                <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEditNews(n)}>Edit</button>
                                <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleDeleteNews(n.id)}>Delete</button>
                              </div>
                            </article>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section 2: YouTube Video Features */}
                  <div>
                    <div style={{ marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid var(--color-border)' }}>
                      <span className="eyebrow eyebrow-gold">In News &amp; Gallery · Section 2</span>
                      <h2 style={{ marginBottom: 4 }}>YouTube Video Features</h2>
                    </div>
                    <div className="grid grid-2" style={{ alignItems: 'start', gap: 32 }}>
                      <div className="form-card">
                        <h3>{editingVideoId ? 'Edit YouTube Video' : 'Add YouTube Video'}</h3>
                        <form onSubmit={handleSaveVideo} className="form-grid" noValidate>
                          <div className="form-group">
                            <label className="form-label" htmlFor="vid-title">Video Title *</label>
                            <input id="vid-title" type="text" className="form-control" value={videoForm.title} onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })} />
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="vid-desc">One-Line Description *</label>
                            <input id="vid-desc" type="text" className="form-control" value={videoForm.description} onChange={(e) => setVideoForm({ ...videoForm, description: e.target.value })} />
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="vid-url">YouTube Video Link *</label>
                            <input id="vid-url" type="url" className="form-control" value={videoForm.url} onChange={(e) => setVideoForm({ ...videoForm, url: e.target.value })} placeholder="https://www.youtube.com/watch?v=..." />
                          </div>
                          {videoError && <span className="form-error visible">{videoError}</span>}
                          {videoStatus && <div className="form-success visible" role="status">{videoStatus}</div>}
                          <div className="btn-group">
                            <button type="submit" className="btn btn-primary">{editingVideoId ? 'Save Video' : 'Add Video'}</button>
                            {editingVideoId && <button type="button" className="btn btn-secondary" onClick={() => { setEditingVideoId(null); setVideoForm(EMPTY_VIDEO); }}>Cancel</button>}
                          </div>
                        </form>
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                          <h3 style={{ margin: 0 }}>Published Videos ({videos.length})</h3>
                          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setVideos(resetVideos())}>Reset Defaults</button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                          {videos.map((v) => (
                            <article key={v.id} className="card" style={{ padding: 16 }}>
                              <h4 style={{ marginBottom: 4 }}>{v.title}</h4>
                              <p style={{ fontSize: '0.86rem', marginBottom: 8 }}>{v.description}</p>
                              <div className="btn-group">
                                <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEditVideo(v)}>Edit</button>
                                <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleDeleteVideo(v.id)}>Delete</button>
                              </div>
                            </article>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section 3: Media Contact for Journalists */}
                  <div>
                    <div style={{ marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid var(--color-border)' }}>
                      <span className="eyebrow">In News &amp; Gallery · Section 3</span>
                      <h2 style={{ marginBottom: 4 }}>Journalist Media Contact</h2>
                    </div>
                    <div className="form-card max-w-narrow" style={{ marginLeft: 0 }}>
                      <form onSubmit={handleSaveMediaContact} className="form-grid">
                        <div className="form-grid form-grid-2">
                          <div className="form-group">
                            <label className="form-label" htmlFor="mc-name">Contact Name *</label>
                            <input id="mc-name" type="text" className="form-control" value={mediaContact.name} onChange={(e) => setMediaContact({ ...mediaContact, name: e.target.value })} />
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="mc-email">Email ID *</label>
                            <input id="mc-email" type="email" className="form-control" value={mediaContact.email} onChange={(e) => setMediaContact({ ...mediaContact, email: e.target.value })} />
                          </div>
                        </div>
                        <div className="form-group">
                          <label className="form-label" htmlFor="mc-photo">Photo (URL or Upload)</label>
                          <input id="mc-photo" type="text" className="form-control" value={mediaContact.photo} onChange={(e) => setMediaContact({ ...mediaContact, photo: e.target.value })} />
                          <input type="file" accept="image/*" onChange={(e) => readFileAsDataUrl(e.target.files?.[0], (url) => setMediaContact((p) => ({ ...p, photo: url })))} style={{ marginTop: 6, fontSize: '0.88rem' }} />
                        </div>
                        {contactStatus && <div className="form-success visible" role="status">{contactStatus}</div>}
                        <div className="btn-group">
                          <button type="submit" className="btn btn-primary">Save Media Contact</button>
                          <button type="button" className="btn btn-secondary" onClick={() => setMediaContact(resetMediaContact())}>Reset Default</button>
                        </div>
                      </form>
                    </div>
                  </div>

                  {/* Section 4: Gallery (Photo + Title) */}
                  <div>
                    <div style={{ marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid var(--color-border)' }}>
                      <span className="eyebrow eyebrow-gold">In News &amp; Gallery · Section 4</span>
                      <h2 style={{ marginBottom: 4 }}>Gallery (Photo + Title)</h2>
                    </div>
                    <div className="grid grid-2" style={{ alignItems: 'start', gap: 32 }}>
                      <div className="form-card">
                        <h3>{editingGalleryId ? 'Edit Gallery Photo' : 'Add Gallery Photo'}</h3>
                        <form onSubmit={handleSaveGallery} className="form-grid" noValidate>
                          <div className="form-group">
                            <label className="form-label" htmlFor="gal-album">Album *</label>
                            <select id="gal-album" className="form-control" value={galleryForm.album} onChange={(e) => setGalleryForm({ ...galleryForm, album: e.target.value })}>
                              {GALLERY_ALBUMS.map((alb) => <option key={alb} value={alb}>{alb}</option>)}
                            </select>
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="gal-title">Title *</label>
                            <input id="gal-title" type="text" className="form-control" value={galleryForm.title} onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })} placeholder="e.g., Karnataka Spastics Society Summer Camp" />
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="gal-cap">Client / Venue &amp; Date *</label>
                            <input id="gal-cap" type="text" className="form-control" value={galleryForm.caption} onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })} placeholder="e.g., Bengaluru · April 2025" />
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="gal-src">Photo (URL or Upload) *</label>
                            <input id="gal-src" type="text" className="form-control" value={galleryForm.src} onChange={(e) => setGalleryForm({ ...galleryForm, src: e.target.value })} />
                            <input type="file" accept="image/*" onChange={(e) => readFileAsDataUrl(e.target.files?.[0], (url) => setGalleryForm((p) => ({ ...p, src: url })))} style={{ marginTop: 6, fontSize: '0.88rem' }} />
                          </div>
                          {galleryError && <span className="form-error visible">{galleryError}</span>}
                          {galleryStatus && <div className="form-success visible" role="status">{galleryStatus}</div>}
                          <div className="btn-group">
                            <button type="submit" className="btn btn-primary">{editingGalleryId ? 'Save Photo' : 'Add Photo'}</button>
                            {editingGalleryId && <button type="button" className="btn btn-secondary" onClick={() => { setEditingGalleryId(null); setGalleryForm(EMPTY_GALLERY); }}>Cancel</button>}
                          </div>
                        </form>
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                          <h3 style={{ margin: 0 }}>Published Photos ({galleryItems.length})</h3>
                          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setGalleryItems(resetGalleryItems())}>Reset Defaults</button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                          {galleryItems.map((g) => (
                            <article key={g.id} className="card" style={{ padding: 16 }}>
                              <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
                                <img src={g.src} alt={g.title} style={{ width: 88, height: 64, borderRadius: 'var(--radius-sm)', objectFit: 'cover', flexShrink: 0 }} />
                                <div style={{ flex: '1 1 180px' }}>
                                  <span className="tag" style={{ marginBottom: 4 }}>{g.album}</span>
                                  <h4 style={{ marginBottom: 2 }}>{g.title}</h4>
                                  <p style={{ fontSize: '0.84rem', marginBottom: 8 }}>{g.caption}</p>
                                  <div className="btn-group">
                                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEditGallery(g)}>Edit</button>
                                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleDeleteGallery(g.id)}>Delete</button>
                                  </div>
                                </div>
                              </div>
                            </article>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activePageTab === 'blog' && (
                /* ==================== PAGE 4: BLOG (SUBSTACK LINKED) ==================== */
                <div>
                  <div style={{ marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid var(--color-border)' }}>
                    <span className="eyebrow eyebrow-gold">Blog Page</span>
                    <h2 style={{ marginBottom: 4 }}>Substack Blog Posts</h2>
                    <p style={{ marginBottom: 0 }}>
                      Add the post image, heading, description, and Substack URL. Both the blog card box and the bottom button will open that Substack link.
                    </p>
                  </div>

                  <div className="grid grid-2" style={{ alignItems: 'start', gap: 32 }}>
                    <div className="form-card">
                      <h3>{editingBlogId ? 'Edit Blog Post' : 'Add Blog Post'}</h3>
                      <form onSubmit={handleSaveBlog} className="form-grid" noValidate>
                        <div className="form-group">
                          <label className="form-label" htmlFor="blog-heading">Heading *</label>
                          <input id="blog-heading" type="text" className="form-control" value={blogForm.heading} onChange={(e) => setBlogForm({ ...blogForm, heading: e.target.value })} placeholder="e.g., What It Means to See, Feel, and Shine" />
                        </div>
                        <div className="form-grid form-grid-2">
                          <div className="form-group">
                            <label className="form-label" htmlFor="blog-cat">Category</label>
                            <select id="blog-cat" className="form-control" value={blogForm.category} onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}>
                              {BLOG_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                            </select>
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="blog-read">Read Time</label>
                            <input id="blog-read" type="text" className="form-control" value={blogForm.readTime} onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })} placeholder="e.g., 4 min read" />
                          </div>
                        </div>
                        <div className="form-group">
                          <label className="form-label" htmlFor="blog-img">Image (URL or Upload)</label>
                          <input id="blog-img" type="text" className="form-control" value={blogForm.image} onChange={(e) => setBlogForm({ ...blogForm, image: e.target.value })} />
                          <input type="file" accept="image/*" onChange={(e) => readFileAsDataUrl(e.target.files?.[0], (url) => setBlogForm((p) => ({ ...p, image: url })))} style={{ marginTop: 6, fontSize: '0.88rem' }} />
                        </div>
                        <div className="form-group">
                          <label className="form-label" htmlFor="blog-desc">Description *</label>
                          <textarea id="blog-desc" rows="3" className="form-control" value={blogForm.description} onChange={(e) => setBlogForm({ ...blogForm, description: e.target.value })} placeholder="Short summary shown on the blog card..." />
                        </div>
                        <div className="form-group">
                          <label className="form-label" htmlFor="blog-url">Substack External Link *</label>
                          <input id="blog-url" type="url" className="form-control" value={blogForm.substackUrl} onChange={(e) => setBlogForm({ ...blogForm, substackUrl: e.target.value })} placeholder="https://arivu.substack.com/p/..." />
                        </div>
                        {blogError && <span className="form-error visible">{blogError}</span>}
                        {blogStatus && <div className="form-success visible" role="status">{blogStatus}</div>}
                        <div className="btn-group">
                          <button type="submit" className="btn btn-primary">{editingBlogId ? 'Save Blog Post' : 'Add Blog Post'}</button>
                          {editingBlogId && <button type="button" className="btn btn-secondary" onClick={() => { setEditingBlogId(null); setBlogForm(EMPTY_BLOG); }}>Cancel</button>}
                        </div>
                      </form>
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                        <h3 style={{ margin: 0 }}>Published Blog Posts ({blogPosts.length})</h3>
                        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setBlogPosts(resetBlogPosts())}>Reset Defaults</button>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        {blogPosts.map((b) => (
                          <article key={b.id} className="card" style={{ padding: 16 }}>
                            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                              <img src={b.image} alt={b.heading} style={{ width: 92, height: 68, borderRadius: 'var(--radius-sm)', objectFit: 'cover', flexShrink: 0 }} />
                              <div style={{ flex: '1 1 200px' }}>
                                <span className="tag" style={{ marginBottom: 4 }}>{b.category} · {b.readTime}</span>
                                <h4 style={{ marginBottom: 4 }}>{b.heading}</h4>
                                <p style={{ fontSize: '0.84rem', marginBottom: 8, wordBreak: 'break-all' }}>{b.substackUrl}</p>
                                <div className="btn-group">
                                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEditBlog(b)}>Edit</button>
                                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleDeleteBlog(b.id)}>Delete</button>
                                </div>
                              </div>
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activePageTab === 'resources' && (
                /* ==================== PAGE 5: RESOURCES ==================== */
                <div>
                  <div style={{ marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid var(--color-border)' }}>
                    <span className="eyebrow">Resources Page</span>
                    <h2 style={{ marginBottom: 4 }}>Videos, Concepts, Quotes &amp; Downloads</h2>
                    <p style={{ marginBottom: 0 }}>Manage all materials shown on the /resources page.</p>
                  </div>

                  <div className="grid grid-2" style={{ alignItems: 'start', gap: 32 }}>
                    <div className="form-card">
                      <h3>{editingResId ? 'Edit Resource' : 'Add Resource'}</h3>
                      <form onSubmit={handleSaveResource} className="form-grid" noValidate>
                        <div className="form-grid form-grid-2">
                          <div className="form-group">
                            <label className="form-label" htmlFor="res-type">Type *</label>
                            <select id="res-type" className="form-control" value={resForm.type} onChange={(e) => setResForm({ ...resForm, type: e.target.value })}>
                              {RESOURCE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                            </select>
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="res-aud">Audience *</label>
                            <select id="res-aud" className="form-control" value={resForm.audience} onChange={(e) => setResForm({ ...resForm, audience: e.target.value })}>
                              {RESOURCE_AUDIENCES.map((a) => <option key={a} value={a}>{a}</option>)}
                            </select>
                          </div>
                        </div>

                        <div className="form-group">
                          <label className="form-label" htmlFor="res-title">Title *</label>
                          <input id="res-title" type="text" className="form-control" value={resForm.title} onChange={(e) => setResForm({ ...resForm, title: e.target.value })} />
                        </div>

                        {resForm.type === 'Videos' && (
                          <>
                            <div className="form-group">
                              <label className="form-label" htmlFor="res-whofor">Who It Is For</label>
                              <input id="res-whofor" type="text" className="form-control" value={resForm.whoFor} onChange={(e) => setResForm({ ...resForm, whoFor: e.target.value })} placeholder="e.g., For educators and parents of teens." />
                            </div>
                            <div className="form-group">
                              <label className="form-label" htmlFor="res-url">Video Link</label>
                              <input id="res-url" type="url" className="form-control" value={resForm.url} onChange={(e) => setResForm({ ...resForm, url: e.target.value })} placeholder="https://www.youtube.com/..." />
                            </div>
                          </>
                        )}

                        {resForm.type === 'Sayings & Reflections' ? (
                          <>
                            <div className="form-group">
                              <label className="form-label" htmlFor="res-quote">Quote *</label>
                              <textarea id="res-quote" rows="2" className="form-control" value={resForm.quote} onChange={(e) => setResForm({ ...resForm, quote: e.target.value })} />
                            </div>
                            <div className="form-group">
                              <label className="form-label" htmlFor="res-author">Attribution</label>
                              <input id="res-author" type="text" className="form-control" value={resForm.author} onChange={(e) => setResForm({ ...resForm, author: e.target.value })} />
                            </div>
                          </>
                        ) : (
                          <div className="form-group">
                            <label className="form-label" htmlFor="res-desc">Description *</label>
                            <textarea id="res-desc" rows="3" className="form-control" value={resForm.desc} onChange={(e) => setResForm({ ...resForm, desc: e.target.value })} />
                          </div>
                        )}

                        {resForm.type === 'Concepts & Tools' && (
                          <div className="form-group">
                            <label className="form-label" htmlFor="res-to">Related Page Path</label>
                            <input id="res-to" type="text" className="form-control" value={resForm.to} onChange={(e) => setResForm({ ...resForm, to: e.target.value })} placeholder="/blog or /for-businesses" />
                          </div>
                        )}

                        {resForm.type === 'Downloads' && (
                          <>
                            <label className="form-checkbox">
                              <input type="checkbox" checked={resForm.requiresEmail} onChange={(e) => setResForm({ ...resForm, requiresEmail: e.target.checked })} />
                              <span>Require work email before download (Business lead capture)</span>
                            </label>
                            <div className="form-group">
                              <label className="form-label" htmlFor="res-fname">Download File Name</label>
                              <input id="res-fname" type="text" className="form-control" value={resForm.fileName} onChange={(e) => setResForm({ ...resForm, fileName: e.target.value })} />
                            </div>
                            <div className="form-group">
                              <label className="form-label" htmlFor="res-dcontent">Worksheet / Checklist Text</label>
                              <textarea id="res-dcontent" rows="3" className="form-control" value={resForm.downloadContent} onChange={(e) => setResForm({ ...resForm, downloadContent: e.target.value })} />
                            </div>
                          </>
                        )}

                        {resError && <span className="form-error visible">{resError}</span>}
                        {resStatus && <div className="form-success visible" role="status">{resStatus}</div>}

                        <div className="btn-group">
                          <button type="submit" className="btn btn-primary">{editingResId ? 'Save Resource' : 'Add Resource'}</button>
                          {editingResId && <button type="button" className="btn btn-secondary" onClick={() => { setEditingResId(null); setResForm(EMPTY_RESOURCE); }}>Cancel</button>}
                        </div>
                      </form>
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                        <h3 style={{ margin: 0 }}>Published Resources ({resources.length})</h3>
                        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setResources(resetResources())}>Reset Defaults</button>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {resources.map((r) => (
                          <article key={r.id} className="card" style={{ padding: 16 }}>
                            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                              <span className="tag" style={{ marginBottom: 0 }}>{r.type}</span>
                              <span className="tag" style={{ marginBottom: 0, background: 'var(--color-cream)' }}>{r.audience}</span>
                            </div>
                            <h4 style={{ marginBottom: 8 }}>{r.title}</h4>
                            <div className="btn-group">
                              <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEditResource(r)}>Edit</button>
                              <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleDeleteResource(r.id)}>Delete</button>
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activePageTab === 'testimonials' && (
                /* ==================== PAGE 6: TESTIMONIALS ==================== */
                <div>
                  <div style={{ marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid var(--color-border)' }}>
                    <span className="eyebrow">Testimonials Page &amp; Home Carousel</span>
                    <h2 style={{ marginBottom: 4 }}>Client &amp; Partner Testimonials</h2>
                    <p style={{ marginBottom: 0 }}>
                      Testimonials added here appear in the 5-second auto-scrolling carousel on the Home page and on{' '}
                      <Link to="/testimonials">/testimonials</Link>.
                    </p>
                  </div>

                  <div className="grid grid-2" style={{ alignItems: 'start', gap: 36 }}>
                    <div className="form-card">
                      <h3>{editingTestId ? 'Edit Testimonial' : 'Add Testimonial'}</h3>
                      <form onSubmit={handleSaveTestimonial} className="form-grid" style={{ marginTop: 16 }}>
                        <div className="form-group">
                          <label className="form-label" htmlFor="test-cat">Category *</label>
                          <select
                            className="form-control"
                            id="test-cat"
                            value={testForm.category}
                            onChange={(e) => setTestForm({ ...testForm, category: e.target.value })}
                          >
                            {TESTIMONIAL_CATEGORIES.map((c) => (
                              <option key={c.value} value={c.value}>{c.label}</option>
                            ))}
                          </select>
                        </div>
                        <div className="form-group">
                          <label className="form-label" htmlFor="test-quote">Testimonial Quote *</label>
                          <textarea
                            className="form-control"
                            id="test-quote"
                            rows="4"
                            value={testForm.quote}
                            onChange={(e) => setTestForm({ ...testForm, quote: e.target.value })}
                            placeholder="“Working with Jayanthi helped me...”"
                          />
                        </div>
                        <div className="form-grid form-grid-2">
                          <div className="form-group">
                            <label className="form-label" htmlFor="test-author">Author / Initials *</label>
                            <input
                              className="form-control"
                              id="test-author"
                              type="text"
                              value={testForm.author}
                              onChange={(e) => setTestForm({ ...testForm, author: e.target.value })}
                              placeholder="e.g., A. R. or Principal M. K."
                            />
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="test-role">Role / Organisation *</label>
                            <input
                              className="form-control"
                              id="test-role"
                              type="text"
                              value={testForm.role}
                              onChange={(e) => setTestForm({ ...testForm, role: e.target.value })}
                              placeholder="e.g., Individual Therapy Client, Bengaluru"
                            />
                          </div>
                        </div>

                        {testError && <span className="form-error visible">{testError}</span>}
                        {testStatus && <div className="form-success visible">{testStatus}</div>}

                        <div className="btn-group">
                          <button type="submit" className="btn btn-primary">
                            {editingTestId ? 'Save Changes' : 'Add Testimonial'}
                          </button>
                          {editingTestId && (
                            <button
                              type="button"
                              className="btn btn-secondary"
                              onClick={() => {
                                setEditingTestId(null);
                                setTestForm(EMPTY_TESTIMONIAL);
                                setTestError('');
                              }}
                            >
                              Cancel Edit
                            </button>
                          )}
                        </div>
                      </form>
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                        <h3 style={{ marginBottom: 0 }}>Published Testimonials ({testimonials.length})</h3>
                        <button type="button" className="btn btn-secondary btn-sm" onClick={handleResetTestimonials}>
                          Reset Defaults
                        </button>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        {testimonials.map((t) => (
                          <article key={t.id} className="card" style={{ padding: 18 }}>
                            <span className="tag" style={{ alignSelf: 'flex-start', marginBottom: 8 }}>{t.tag}</span>
                            <p className="testimonial-quote" style={{ fontSize: '0.95rem', marginBottom: 10 }}>{t.quote}</p>
                            <p style={{ fontSize: '0.86rem', marginBottom: 12 }}>
                              <strong>{t.author}</strong> · {t.role}
                            </p>
                            <div className="btn-group">
                              <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEditTestimonial(t)}>
                                Edit
                              </button>
                              <button
                                type="button"
                                className="btn btn-sm"
                                style={{ background: '#FDE8E8', color: '#9B1C1C' }}
                                onClick={() => handleDeleteTestimonial(t.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
