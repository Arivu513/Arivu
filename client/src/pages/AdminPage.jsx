import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import {
  ADMIN_UNAUTHORIZED_EVENT,
  clearAdminSession,
  getAdminExpiresAt,
  getAdminToken,
  setAdminSession,
} from '../data/apiSync';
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
  getNewsItems,
  getVideos,
  resetGalleryItems,
  resetNewsItems,
  resetVideos,
  saveGalleryItems,
  saveNewsItems,
  saveVideos,
} from '../data/newsGallery';
import { getBlogPosts, resetBlogPosts, saveBlogPosts } from '../data/blogs';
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
  layout: 'auto',
  title: '',
  caption: '',
  src: '',
  images: [],
};

const EMPTY_BLOG = {
  id: '',
  image: '/assets/images/workshop-session.svg',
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
  const [authed, setAuthed] = useState(() => Boolean(getAdminToken()));
  const [passInput, setPassInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [activePageTab, setActivePageTab] = useState('workshops'); // 'workshops' | 'about'

  // Workshops & Events -> Upcoming state
  const [events, setEvents] = useState(() => getUpcomingEvents());
  const [form, setForm] = useState(EMPTY_EVENT);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState('');

  // Workshops & Events -> Past Events & Mini Case Studies state
  const [pastEvents, setPastEvents] = useState(() => getPastEvents());
  const [pastForm, setPastForm] = useState(EMPTY_PAST_EVENT);
  const [editingPastId, setEditingPastId] = useState(null);
  const [pastError, setPastError] = useState('');

  // About Us -> Our Experts state
  const [experts, setExperts] = useState(() => getTeamMembers());
  const [expertForm, setExpertForm] = useState(EMPTY_EXPERT);
  const [editingExpertId, setEditingExpertId] = useState(null);
  const [expertError, setExpertError] = useState('');

  // About Us -> Credentials & Affiliations (Logos) state
  const [credentials, setCredentials] = useState(() => getCredentials());
  const [credForm, setCredForm] = useState(EMPTY_CREDENTIAL);
  const [editingCredId, setEditingCredId] = useState(null);
  const [credError, setCredError] = useState('');

  // In News & Gallery -> News, Videos, Media Contact, Gallery state
  const [newsItems, setNewsItems] = useState(() => getNewsItems());
  const [newsForm, setNewsForm] = useState(EMPTY_NEWS);
  const [editingNewsId, setEditingNewsId] = useState(null);
  const [newsError, setNewsError] = useState('');

  const [videos, setVideos] = useState(() => getVideos());
  const [videoForm, setVideoForm] = useState(EMPTY_VIDEO);
  const [editingVideoId, setEditingVideoId] = useState(null);
  const [videoError, setVideoError] = useState('');

  const [galleryItems, setGalleryItems] = useState(() => getGalleryItems());
  const [galleryForm, setGalleryForm] = useState(EMPTY_GALLERY);
  const [editingGalleryId, setEditingGalleryId] = useState(null);
  const [galleryError, setGalleryError] = useState('');

  // Blog -> Substack-linked posts state
  const [blogPosts, setBlogPosts] = useState(() => getBlogPosts());
  const [blogForm, setBlogForm] = useState(EMPTY_BLOG);
  const [editingBlogId, setEditingBlogId] = useState(null);
  const [blogError, setBlogError] = useState('');

  // Resources state
  const [resources, setResources] = useState(() => getResources());
  const [resForm, setResForm] = useState(EMPTY_RESOURCE);
  const [editingResId, setEditingResId] = useState(null);
  const [resError, setResError] = useState('');

  // Testimonials state
  const [testimonials, setTestimonials] = useState(() => getTestimonials());
  const [testForm, setTestForm] = useState(EMPTY_TESTIMONIAL);
  const [editingTestId, setEditingTestId] = useState(null);
  const [testError, setTestError] = useState('');

  // Shared drag-and-drop reorder state across all admin lists
  const [dragState, setDragState] = useState({ listKey: null, fromIdx: null, overIdx: null });

  const getDragProps = (listKey, idx, items, setItems, saveFn) => {
    const isOver = dragState.listKey === listKey && dragState.overIdx === idx && dragState.fromIdx !== idx;
    const isDragging = dragState.listKey === listKey && dragState.fromIdx === idx;
    return {
      draggable: true,
      onDragStart: () => setDragState({ listKey, fromIdx: idx, overIdx: null }),
      onDragOver: (e) => {
        e.preventDefault();
        if (dragState.listKey === listKey && dragState.overIdx !== idx) {
          setDragState((prev) => ({ ...prev, overIdx: idx }));
        }
      },
      onDrop: (e) => {
        e.preventDefault();
        if (dragState.listKey !== listKey || dragState.fromIdx === null || dragState.fromIdx === idx) {
          setDragState({ listKey: null, fromIdx: null, overIdx: null });
          return;
        }
        const next = [...items];
        const [moved] = next.splice(dragState.fromIdx, 1);
        next.splice(idx, 0, moved);
        setItems(next);
        saveFn(next);
        setDragState({ listKey: null, fromIdx: null, overIdx: null });
      },
      onDragEnd: () => setDragState({ listKey: null, fromIdx: null, overIdx: null }),
      style: {
        cursor: 'grab',
        opacity: isDragging ? 0.55 : 1,
        borderColor: isOver ? 'var(--color-sage-700)' : undefined,
        boxShadow: isOver ? '0 0 0 2px rgba(119, 68, 126, 0.25)' : undefined,
      },
    };
  };

  const handleLogout = useCallback((message = '') => {
    const token = getAdminToken();
    if (token) {
      fetch('/api/admin/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    clearAdminSession();
    setAuthed(false);
    setPassInput('');
    setAuthError(message);
  }, []);

  useEffect(() => {
    if (!authed) return undefined;

    const token = getAdminToken();
    const expiresAt = getAdminExpiresAt();
    if (!token || !expiresAt) {
      handleLogout('Session expired. Please sign in again.');
      return undefined;
    }

    fetch('/api/admin/verify', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (res.status === 401) {
          handleLogout('Session expired. Please sign in again.');
        }
      })
      .catch(() => {});

    const INACTIVITY_MS = 30 * 60 * 1000;
    const remainingMs = Math.max(0, expiresAt - Date.now());
    const expiryTimer = setTimeout(() => {
      handleLogout('Session expired after 30 minutes. Please sign in again.');
    }, remainingMs);

    let inactivityTimer = setTimeout(() => {
      handleLogout('Logged out due to 30 minutes of inactivity.');
    }, INACTIVITY_MS);

    const resetInactivity = () => {
      clearTimeout(inactivityTimer);
      inactivityTimer = setTimeout(() => {
        handleLogout('Logged out due to 30 minutes of inactivity.');
      }, INACTIVITY_MS);
    };

    const onUnauthorized = () => {
      handleLogout('Session expired. Please sign in again.');
    };

    const activityEvents = ['mousemove', 'keydown', 'click', 'scroll'];
    activityEvents.forEach((evt) => window.addEventListener(evt, resetInactivity, { passive: true }));
    window.addEventListener(ADMIN_UNAUTHORIZED_EVENT, onUnauthorized);

    return () => {
      clearTimeout(expiryTimer);
      clearTimeout(inactivityTimer);
      activityEvents.forEach((evt) => window.removeEventListener(evt, resetInactivity));
      window.removeEventListener(ADMIN_UNAUTHORIZED_EVENT, onUnauthorized);
    };
  }, [authed, handleLogout]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!passInput) {
      setAuthError('Please enter your passcode.');
      return;
    }
    setAuthLoading(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passInput }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json?.ok && json.token) {
        setAdminSession(json.token, json.expiresAt);
        setAuthed(true);
        setPassInput('');
        setAuthError('');
      } else {
        setAuthError(json?.error || 'Incorrect passcode. Please try again.');
      }
    } catch {
      setAuthError('Unable to reach authentication server.');
    } finally {
      setAuthLoading(false);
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
    if (!form.title.trim() || !form.eventDate.trim() || !form.time.trim()) {
      setFormError('Please fill in Title, Date, and Time.');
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
    setForm(EMPTY_EVENT);
    setEditingId(null);
  };

  const handleEditEvent = (ev) => {
    setEditingId(ev.id);
    setForm({ ...EMPTY_EVENT, ...ev });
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
  };

  const handleResetEvents = () => {
    setEvents(resetUpcomingEvents());
    setForm(EMPTY_EVENT);
    setEditingId(null);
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
  };

  const handleResetPast = () => {
    setPastEvents(resetPastEvents());
    setPastForm(EMPTY_PAST_EVENT);
    setEditingPastId(null);
  };

  /* --- Our Board Handlers --- */
  const handleSaveExpert = (e) => {
    e.preventDefault();
    if (!expertForm.name.trim() || !expertForm.role.trim() || !expertForm.specialisations.trim()) {
      setExpertError('Please fill in Name, Role, and Specialisations.');
      return;
    }

    setExpertError('');
    const updated = editingExpertId
      ? experts.map((m) => (m.id === editingExpertId ? { ...expertForm, id: editingExpertId } : m))
      : [...experts, { ...expertForm, id: `expert-${Date.now()}` }];

    setExperts(updated);
    saveTeamMembers(updated);
    setExpertForm(EMPTY_EXPERT);
    setEditingExpertId(null);
  };

  const handleEditExpert = (member) => {
    setEditingExpertId(member.id);
    setExpertForm({ ...EMPTY_EXPERT, ...member });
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
  };

  const handleResetExperts = () => {
    setExperts(resetTeamMembers());
    setExpertForm(EMPTY_EXPERT);
    setEditingExpertId(null);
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
    setCredForm(EMPTY_CREDENTIAL);
    setEditingCredId(null);
  };

  const handleEditCred = (item) => {
    setEditingCredId(item.id);
    setCredForm({ ...EMPTY_CREDENTIAL, ...item });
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
  };

  const handleResetCreds = () => {
    setCredentials(resetCredentials());
    setCredForm(EMPTY_CREDENTIAL);
    setEditingCredId(null);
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
    setNewsForm(EMPTY_NEWS);
    setEditingNewsId(null);
  };

  const handleEditNews = (item) => {
    setEditingNewsId(item.id);
    setNewsForm({ ...EMPTY_NEWS, ...item });
    setNewsError('');
  };

  const handleDeleteNews = (id) => {
    const updated = newsItems.filter((n) => n.id !== id);
    setNewsItems(updated);
    saveNewsItems(updated);
    if (editingNewsId === id) {
      setEditingNewsId(null);
      setNewsForm(EMPTY_NEWS);
    }
  };

  const handleSaveVideo = (e) => {
    e.preventDefault();
    if (!videoForm.title.trim() || !videoForm.url.trim()) {
      setVideoError('Please fill in Title and YouTube URL.');
      return;
    }
    setVideoError('');
    const updated = editingVideoId
      ? videos.map((v) => (v.id === editingVideoId ? { ...videoForm, id: editingVideoId } : v))
      : [...videos, { ...videoForm, id: `vid-${Date.now()}` }];
    setVideos(updated);
    saveVideos(updated);
    setVideoForm(EMPTY_VIDEO);
    setEditingVideoId(null);
  };

  const handleEditVideo = (vid) => {
    setEditingVideoId(vid.id);
    setVideoForm({ ...EMPTY_VIDEO, ...vid });
    setVideoError('');
  };

  const handleDeleteVideo = (id) => {
    const updated = videos.filter((v) => v.id !== id);
    setVideos(updated);
    saveVideos(updated);
    if (editingVideoId === id) {
      setEditingVideoId(null);
      setVideoForm(EMPTY_VIDEO);
    }
  };

  const [galleryUrlInput, setGalleryUrlInput] = useState('');

  const handleAddGalleryFiles = (fileList) => {
    if (!fileList || fileList.length === 0) return;
    Array.from(fileList).forEach((file) => {
      readFileAsDataUrl(file, (url) => {
        setGalleryForm((prev) => {
          const nextImages = [...(prev.images || []), url];
          return { ...prev, images: nextImages, src: prev.src || nextImages[0] || '' };
        });
      });
    });
  };

  const handleAddGalleryUrl = () => {
    const trimmed = galleryUrlInput.trim();
    if (!trimmed) return;
    setGalleryForm((prev) => {
      const nextImages = [...(prev.images || []), trimmed];
      return { ...prev, images: nextImages, src: prev.src || nextImages[0] || '' };
    });
    setGalleryUrlInput('');
  };

  const handleRemoveGalleryImage = (idx) => {
    setGalleryForm((prev) => {
      const nextImages = (prev.images || []).filter((_, i) => i !== idx);
      return { ...prev, images: nextImages, src: nextImages[0] || '' };
    });
  };

  const handleMoveGalleryImage = (idx, dir) => {
    setGalleryForm((prev) => {
      const list = [...(prev.images || [])];
      const targetIdx = idx + dir;
      if (targetIdx < 0 || targetIdx >= list.length) return prev;
      [list[idx], list[targetIdx]] = [list[targetIdx], list[idx]];
      return { ...prev, images: list, src: list[0] || '' };
    });
  };

  const getMosaicSlotLabel = (idx) => {
    if (idx === 0) return '1 · Small (Under Text)';
    if (idx === 1) return '2 · Small (Under Text)';
    if (idx === 2) return '3 · Big Top';
    if (idx === 3) return '4 · Big Bottom';
    const extraIdx = (idx - 4) % 3;
    if (extraIdx === 0) return `${idx + 1} · Big`;
    return `${idx + 1} · Small`;
  };

  const handleSaveGallery = (e) => {
    e.preventDefault();
    const images = (galleryForm.images && galleryForm.images.length > 0)
      ? galleryForm.images
      : (galleryForm.src?.trim() ? [galleryForm.src.trim()] : []);
    if (!galleryForm.title.trim() || images.length === 0) {
      setGalleryError('Please fill in Heading and at least 1 Image.');
      return;
    }
    setGalleryError('');
    const payload = {
      ...galleryForm,
      title: galleryForm.title.trim(),
      caption: galleryForm.caption.trim(),
      images,
      src: images[0],
    };
    const updated = editingGalleryId
      ? galleryItems.map((g) => (g.id === editingGalleryId ? { ...payload, id: editingGalleryId } : g))
      : [{ ...payload, id: `gal-${Date.now()}` }, ...galleryItems];
    setGalleryItems(updated);
    saveGalleryItems(updated);
    setGalleryForm(EMPTY_GALLERY);
    setGalleryUrlInput('');
    setEditingGalleryId(null);
  };

  const handleEditGallery = (item) => {
    const imgs = Array.isArray(item.images) && item.images.length > 0
      ? item.images
      : (item.src ? [item.src] : []);
    setEditingGalleryId(item.id);
    setGalleryForm({ ...EMPTY_GALLERY, ...item, images: imgs, src: imgs[0] || '' });
    setGalleryUrlInput('');
    setGalleryError('');
  };

  const handleDeleteGallery = (id) => {
    const updated = galleryItems.filter((g) => g.id !== id);
    setGalleryItems(updated);
    saveGalleryItems(updated);
    if (editingGalleryId === id) {
      setEditingGalleryId(null);
      setGalleryForm(EMPTY_GALLERY);
    }
  };

  /* --- Blog (Substack) Handlers --- */
  const handleSaveBlog = (e) => {
    e.preventDefault();
    if (!blogForm.heading.trim() || !blogForm.substackUrl.trim()) {
      setBlogError('Please fill in Heading and Substack Link.');
      return;
    }
    setBlogError('');
    const updated = editingBlogId
      ? blogPosts.map((b) => (b.id === editingBlogId ? { ...blogForm, id: editingBlogId } : b))
      : [{ ...blogForm, id: `blog-${Date.now()}` }, ...blogPosts];
    setBlogPosts(updated);
    saveBlogPosts(updated);
    setBlogForm(EMPTY_BLOG);
    setEditingBlogId(null);
  };

  const handleEditBlog = (post) => {
    setEditingBlogId(post.id);
    setBlogForm({ ...EMPTY_BLOG, ...post });
    setBlogError('');
  };

  const handleDeleteBlog = (id) => {
    const updated = blogPosts.filter((b) => b.id !== id);
    setBlogPosts(updated);
    saveBlogPosts(updated);
    if (editingBlogId === id) {
      setEditingBlogId(null);
      setBlogForm(EMPTY_BLOG);
    }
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
    setResError('');
    const updated = editingResId
      ? resources.map((r) => (r.id === editingResId ? { ...resForm, id: editingResId } : r))
      : [{ ...resForm, id: `res-${Date.now()}` }, ...resources];
    setResources(updated);
    saveResources(updated);
    setResForm(EMPTY_RESOURCE);
    setEditingResId(null);
  };

  const handleEditResource = (item) => {
    setEditingResId(item.id);
    setResForm({ ...EMPTY_RESOURCE, ...item });
    setResError('');
  };

  const handleDeleteResource = (id) => {
    const updated = resources.filter((r) => r.id !== id);
    setResources(updated);
    saveResources(updated);
    if (editingResId === id) {
      setEditingResId(null);
      setResForm(EMPTY_RESOURCE);
    }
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
    setTestForm(EMPTY_TESTIMONIAL);
    setEditingTestId(null);
  };

  const handleEditTestimonial = (item) => {
    setEditingTestId(item.id);
    setTestForm({ ...EMPTY_TESTIMONIAL, ...item });
    setTestError('');
  };

  const handleDeleteTestimonial = (id) => {
    const updated = testimonials.filter((t) => t.id !== id);
    setTestimonials(updated);
    saveTestimonials(updated);
    if (editingTestId === id) {
      setEditingTestId(null);
      setTestForm(EMPTY_TESTIMONIAL);
    }
  };

  const handleResetTestimonials = () => {
    setTestimonials(resetTestimonials());
    setTestForm(EMPTY_TESTIMONIAL);
    setEditingTestId(null);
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
            <p style={{ marginBottom: 0 }}>Manage page content.</p>
          </div>
          {authed && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => handleLogout('')}
            >
              Logout
            </button>
          )}
        </div>
      </section>

      <section className="section bg-white">
        <div className={authed ? 'container admin-container-full' : 'container'}>
          {!authed ? (
            <div className="max-w-narrow">
              <div className="form-card">
                <h2>Admin Sign In</h2>
                <p>Enter your admin passcode to manage site content.</p>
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
                      autoComplete="current-password"
                    />
                    {authError && <span className="form-error visible">{authError}</span>}
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ justifySelf: 'start' }} disabled={authLoading}>
                    {authLoading ? 'Signing In...' : 'Sign In'}
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <div className="admin-layout">
              {/* Sticky Left Sidebar Navigation */}
              <aside className="admin-sidebar" role="tablist" aria-label="Admin pages">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePageTab === 'workshops'}
                  className={`admin-nav-btn${activePageTab === 'workshops' ? ' active' : ''}`}
                  onClick={() => setActivePageTab('workshops')}
                >
                  Workshops &amp; Events
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePageTab === 'about'}
                  className={`admin-nav-btn${activePageTab === 'about' ? ' active' : ''}`}
                  onClick={() => setActivePageTab('about')}
                >
                  About Us
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePageTab === 'news'}
                  className={`admin-nav-btn${activePageTab === 'news' ? ' active' : ''}`}
                  onClick={() => setActivePageTab('news')}
                >
                  In News &amp; Gallery
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePageTab === 'blog'}
                  className={`admin-nav-btn${activePageTab === 'blog' ? ' active' : ''}`}
                  onClick={() => setActivePageTab('blog')}
                >
                  Blog
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePageTab === 'resources'}
                  className={`admin-nav-btn${activePageTab === 'resources' ? ' active' : ''}`}
                  onClick={() => setActivePageTab('resources')}
                >
                  Resources
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePageTab === 'testimonials'}
                  className={`admin-nav-btn${activePageTab === 'testimonials' ? ' active' : ''}`}
                  onClick={() => setActivePageTab('testimonials')}
                >
                  Testimonials
                </button>
              </aside>

              <div className="admin-content">

              {activePageTab === 'workshops' && (
                /* ==================== PAGE 1: WORKSHOPS & EVENTS (UNIFIED SECTION) ==================== */
                <div>
                  {/* Upcoming & Past Workshops (Tracked automatically by date) */}
                  <div>
                    <div style={{ marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid var(--color-border)' }}>
                      <span className="eyebrow eyebrow-gold">Workshops &amp; Events</span>
                      <h2 style={{ marginBottom: 4 }}>Manage Workshops &amp; Events</h2>
                      <p style={{ marginBottom: 0 }}>
                        Add upcoming or past-dated events here. Events whose date has passed automatically appear in the <strong>Past Events</strong> grid on <code>/workshops-events</code>.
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
                            <label className="form-label" htmlFor="ev-desc">Short 2-Line Description (Optional)</label>
                            <textarea id="ev-desc" rows="3" className="form-control" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                          </div>
                          {formError && <span className="form-error visible">{formError}</span>}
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
                          {events.map((ev, idx) => {
                            const isPast = ev.eventDate && ev.eventDate < todayIso;
                            const drag = getDragProps('events', idx, events, setEvents, saveUpcomingEvents);
                            return (
                              <article key={ev.id} className="card" {...drag} style={{ padding: 18, ...drag.style }}>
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
                </div>
              )}

              {activePageTab === 'about' && (
                /* ==================== PAGE 2: ABOUT US (2 SEPARATE SECTIONS) ==================== */
                <div style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
                  {/* About Us Section A: Our Board */}
                  <div>
                    <div style={{ marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid var(--color-border)' }}>
                      <span className="eyebrow">About Us · Section 1</span>
                      <h2 style={{ marginBottom: 4 }}>Our Board</h2>
                      <p style={{ marginBottom: 0 }}>Displayed in a 2-column grid on the About Us page.</p>
                    </div>

                    <div className="grid grid-2" style={{ alignItems: 'start', gap: 32 }}>
                      <div className="form-card">
                        <h3>{editingExpertId ? 'Edit Board Member' : 'Add Board Member'}</h3>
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
                            <label className="form-label" htmlFor="exp-bio">Short Bio (Optional)</label>
                            <textarea id="exp-bio" rows="4" className="form-control" value={expertForm.bio} onChange={(e) => setExpertForm({ ...expertForm, bio: e.target.value })} />
                          </div>
                          {expertError && <span className="form-error visible">{expertError}</span>}
                          <div className="btn-group">
                            <button type="submit" className="btn btn-primary">{editingExpertId ? 'Save Member' : 'Add Member'}</button>
                            {editingExpertId && (
                              <button type="button" className="btn btn-secondary" onClick={() => { setEditingExpertId(null); setExpertForm(EMPTY_EXPERT); }}>Cancel Edit</button>
                            )}
                          </div>
                        </form>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                          <h3 style={{ margin: 0 }}>Published Board ({experts.length})</h3>
                          <button type="button" className="btn btn-secondary btn-sm" onClick={handleResetExperts}>Reset Defaults</button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                          {experts.map((m, idx) => {
                            const drag = getDragProps('experts', idx, experts, setExperts, saveTeamMembers);
                            return (
                            <article key={m.id} className="card" {...drag} style={{ padding: 18, ...drag.style }}>
                              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                                <img src={m.photo} alt={m.name} style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
                                <div style={{ flex: '1 1 200px' }}>
                                  <h4 style={{ marginBottom: 2 }}>{m.name}</h4>
                                  <p style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--color-sage-700)', marginBottom: 8 }}>{m.role}</p>
                                  <div className="btn-group">
                                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEditExpert(m)}>Edit</button>
                                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleDeleteExpert(m.id)}>Delete</button>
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
                          {credentials.map((item, idx) => {
                            const drag = getDragProps('credentials', idx, credentials, setCredentials, saveCredentials);
                            return (
                            <article key={item.id} className="card" {...drag} style={{ padding: 16, ...drag.style }}>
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
                            );
                          })}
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
                          {newsItems.map((n, idx) => {
                            const drag = getDragProps('news', idx, newsItems, setNewsItems, saveNewsItems);
                            return (
                            <article key={n.id} className="card" {...drag} style={{ padding: 16, ...drag.style }}>
                              <span className="tag" style={{ marginBottom: 6 }}>{n.outlet} · {n.date}</span>
                              <h4 style={{ marginBottom: 8 }}>{n.headline}</h4>
                              <div className="btn-group">
                                <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEditNews(n)}>Edit</button>
                                <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleDeleteNews(n.id)}>Delete</button>
                              </div>
                              </article>
                            );
                          })}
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
                            <label className="form-label" htmlFor="vid-desc">One-Line Description (Optional)</label>
                            <input id="vid-desc" type="text" className="form-control" value={videoForm.description} onChange={(e) => setVideoForm({ ...videoForm, description: e.target.value })} />
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="vid-url">YouTube Video Link *</label>
                            <input id="vid-url" type="url" className="form-control" value={videoForm.url} onChange={(e) => setVideoForm({ ...videoForm, url: e.target.value })} placeholder="https://www.youtube.com/watch?v=..." />
                          </div>
                          {videoError && <span className="form-error visible">{videoError}</span>}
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
                          {videos.map((v, idx) => {
                            const drag = getDragProps('videos', idx, videos, setVideos, saveVideos);
                            return (
                            <article key={v.id} className="card" {...drag} style={{ padding: 16, ...drag.style }}>
                              <h4 style={{ marginBottom: 4 }}>{v.title}</h4>
                              <p style={{ fontSize: '0.86rem', marginBottom: 8 }}>{v.description}</p>
                              <div className="btn-group">
                                <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEditVideo(v)}>Edit</button>
                                <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleDeleteVideo(v.id)}>Delete</button>
                              </div>
                              </article>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section 3: Gallery (Heading, Paragraph & Multiple Mosaic Images) */}
                  <div>
                    <div style={{ marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid var(--color-border)' }}>
                      <span className="eyebrow eyebrow-gold">In News &amp; Gallery · Section 3</span>
                      <h2 style={{ marginBottom: 4 }}>Gallery (Heading, Paragraph &amp; Multiple Images)</h2>
                      <p style={{ marginBottom: 0 }}>
                        Mosaic layout alternates automatically per gallery: Entry 1 places Heading + 2 small images on the Left and 2 big images on the Right (with extra images flowing as 1 big left + 2 small right); Entry 2 mirrors to the opposite side.
                      </p>
                    </div>
                    <div className="grid grid-2" style={{ alignItems: 'start', gap: 32 }}>
                      <div className="form-card">
                        <h3>{editingGalleryId ? 'Edit Gallery Entry' : 'Add Gallery Entry'}</h3>
                        <form onSubmit={handleSaveGallery} className="form-grid" noValidate>
                          <div className="form-grid form-grid-2">
                            <div className="form-group">
                              <label className="form-label" htmlFor="gal-album">Album *</label>
                              <select id="gal-album" className="form-control" value={galleryForm.album} onChange={(e) => setGalleryForm({ ...galleryForm, album: e.target.value })}>
                                {GALLERY_ALBUMS.map((alb) => <option key={alb} value={alb}>{alb}</option>)}
                              </select>
                            </div>
                            <div className="form-group">
                              <label className="form-label" htmlFor="gal-layout">Mosaic Position</label>
                              <select id="gal-layout" className="form-control" value={galleryForm.layout || 'auto'} onChange={(e) => setGalleryForm({ ...galleryForm, layout: e.target.value })}>
                                <option value="auto">Auto (Alternating Left / Right)</option>
                                <option value="left">Heading Left · Big Images Right</option>
                                <option value="right">Heading Right · Big Images Left</option>
                              </select>
                            </div>
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="gal-title">Heading *</label>
                            <input id="gal-title" type="text" className="form-control" value={galleryForm.title} onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })} placeholder="e.g., Karnataka Spastics Society Summer Camp" />
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="gal-cap">Paragraph / Description (Optional)</label>
                            <textarea id="gal-cap" rows="3" className="form-control" value={galleryForm.caption} onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })} placeholder="Short paragraph naming the client/venue, date, and highlights..." />
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="gal-files">Upload Multiple Images *</label>
                            <input
                              id="gal-files"
                              type="file"
                              accept="image/*"
                              multiple
                              onChange={(e) => handleAddGalleryFiles(e.target.files)}
                              style={{ fontSize: '0.88rem' }}
                            />
                            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                              <input
                                type="url"
                                className="form-control"
                                value={galleryUrlInput}
                                onChange={(e) => setGalleryUrlInput(e.target.value)}
                                placeholder="Or paste an image URL and click Add"
                              />
                              <button type="button" className="btn btn-secondary btn-sm" onClick={handleAddGalleryUrl}>
                                Add
                              </button>
                            </div>
                            {galleryForm.images?.length > 0 && (
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 12 }}>
                                {galleryForm.images.map((imgUrl, idx) => (
                                  <div
                                    key={idx}
                                    style={{
                                      position: 'relative',
                                      width: 118,
                                      background: 'var(--color-cream)',
                                      border: '1px solid var(--color-border)',
                                      borderRadius: 'var(--radius-sm)',
                                      padding: 6,
                                    }}
                                  >
                                    <img
                                      src={imgUrl}
                                      alt={`Preview ${idx + 1}`}
                                      style={{ width: '100%', height: 68, objectFit: 'cover', borderRadius: 4, marginBottom: 4 }}
                                    />
                                    <div style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--color-sage-800)', marginBottom: 4, textAlign: 'center' }}>
                                      {getMosaicSlotLabel(idx)}
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 4 }}>
                                      <button
                                        type="button"
                                        aria-label="Move image earlier"
                                        disabled={idx === 0}
                                        onClick={() => handleMoveGalleryImage(idx, -1)}
                                        style={{
                                          flex: 1,
                                          border: '1px solid var(--color-border)',
                                          background: '#fff',
                                          borderRadius: 4,
                                          padding: '2px 0',
                                          fontSize: '0.75rem',
                                          cursor: idx === 0 ? 'not-allowed' : 'pointer',
                                          opacity: idx === 0 ? 0.4 : 1,
                                        }}
                                      >
                                        ←
                                      </button>
                                      <button
                                        type="button"
                                        aria-label="Move image later"
                                        disabled={idx === galleryForm.images.length - 1}
                                        onClick={() => handleMoveGalleryImage(idx, 1)}
                                        style={{
                                          flex: 1,
                                          border: '1px solid var(--color-border)',
                                          background: '#fff',
                                          borderRadius: 4,
                                          padding: '2px 0',
                                          fontSize: '0.75rem',
                                          cursor: idx === galleryForm.images.length - 1 ? 'not-allowed' : 'pointer',
                                          opacity: idx === galleryForm.images.length - 1 ? 0.4 : 1,
                                        }}
                                      >
                                        →
                                      </button>
                                    </div>
                                    <button
                                      type="button"
                                      aria-label="Remove image"
                                      onClick={() => handleRemoveGalleryImage(idx)}
                                      style={{
                                        position: 'absolute',
                                        top: -6,
                                        right: -6,
                                        width: 20,
                                        height: 20,
                                        borderRadius: '50%',
                                        border: 'none',
                                        background: 'var(--color-charcoal)',
                                        color: '#fff',
                                        fontSize: '0.75rem',
                                        cursor: 'pointer',
                                        lineHeight: 1,
                                      }}
                                    >
                                      ×
                                    </button>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                          {galleryError && <span className="form-error visible">{galleryError}</span>}
                          <div className="btn-group">
                            <button type="submit" className="btn btn-primary">{editingGalleryId ? 'Save Gallery Entry' : 'Add Gallery Entry'}</button>
                            {editingGalleryId && <button type="button" className="btn btn-secondary" onClick={() => { setEditingGalleryId(null); setGalleryForm(EMPTY_GALLERY); setGalleryUrlInput(''); }}>Cancel</button>}
                          </div>
                        </form>
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                          <h3 style={{ margin: 0 }}>Published Gallery ({galleryItems.length})</h3>
                          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setGalleryItems(resetGalleryItems())}>Reset Defaults</button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                          {galleryItems.map((g, idx) => {
                            const imgs = Array.isArray(g.images) && g.images.length > 0 ? g.images : (g.src ? [g.src] : []);
                            const drag = getDragProps('gallery', idx, galleryItems, setGalleryItems, saveGalleryItems);
                            return (
                              <article key={g.id} className="card" {...drag} style={{ padding: 16, ...drag.style }}>
                                <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
                                  <img src={imgs[0]} alt={g.title} style={{ width: 88, height: 64, borderRadius: 'var(--radius-sm)', objectFit: 'cover', flexShrink: 0 }} />
                                  <div style={{ flex: '1 1 180px' }}>
                                    <span className="tag" style={{ marginBottom: 4 }}>{g.album} · {imgs.length} photo{imgs.length === 1 ? '' : 's'}</span>
                                    <h4 style={{ marginBottom: 2 }}>{g.title}</h4>
                                    <p style={{ fontSize: '0.84rem', marginBottom: 8 }}>{g.caption}</p>
                                    <div className="btn-group">
                                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEditGallery(g)}>Edit</button>
                                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleDeleteGallery(g.id)}>Delete</button>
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
                        <div className="form-group">
                          <label className="form-label" htmlFor="blog-img">Image (URL or Upload)</label>
                          <input id="blog-img" type="text" className="form-control" value={blogForm.image} onChange={(e) => setBlogForm({ ...blogForm, image: e.target.value })} />
                          <input type="file" accept="image/*" onChange={(e) => readFileAsDataUrl(e.target.files?.[0], (url) => setBlogForm((p) => ({ ...p, image: url })))} style={{ marginTop: 6, fontSize: '0.88rem' }} />
                        </div>
                        <div className="form-group">
                          <label className="form-label" htmlFor="blog-desc">Description (Optional)</label>
                          <textarea id="blog-desc" rows="3" className="form-control" value={blogForm.description} onChange={(e) => setBlogForm({ ...blogForm, description: e.target.value })} placeholder="Short summary shown on the blog card..." />
                        </div>
                        <div className="form-group">
                          <label className="form-label" htmlFor="blog-url">Substack External Link *</label>
                          <input id="blog-url" type="url" className="form-control" value={blogForm.substackUrl} onChange={(e) => setBlogForm({ ...blogForm, substackUrl: e.target.value })} placeholder="https://arivu.substack.com/p/..." />
                        </div>
                        {blogError && <span className="form-error visible">{blogError}</span>}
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
                        {blogPosts.map((b, idx) => {
                          const drag = getDragProps('blog', idx, blogPosts, setBlogPosts, saveBlogPosts);
                          return (
                          <article key={b.id} className="card" {...drag} style={{ padding: 16, ...drag.style }}>
                            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                              <img src={b.image} alt={b.heading} style={{ width: 92, height: 68, borderRadius: 'var(--radius-sm)', objectFit: 'cover', flexShrink: 0 }} />
                              <div style={{ flex: '1 1 200px' }}>
                                <h4 style={{ marginBottom: 4 }}>{b.heading}</h4>
                                <p style={{ fontSize: '0.84rem', marginBottom: 8, wordBreak: 'break-all' }}>{b.substackUrl}</p>
                                <div className="btn-group">
                                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEditBlog(b)}>Edit</button>
                                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleDeleteBlog(b.id)}>Delete</button>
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
                            <label className="form-label" htmlFor="res-desc">Description (Optional)</label>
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
                        {resources.map((r, idx) => {
                          const drag = getDragProps('resources', idx, resources, setResources, saveResources);
                          return (
                          <article key={r.id} className="card" {...drag} style={{ padding: 16, ...drag.style }}>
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
                          );
                        })}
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
                        {testimonials.map((t, idx) => {
                          const drag = getDragProps('testimonials', idx, testimonials, setTestimonials, saveTestimonials);
                          return (
                          <article key={t.id} className="card" {...drag} style={{ padding: 18, ...drag.style }}>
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
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
