import { syncKeyToServer, resetKeyOnServer } from './apiSync.js';

const NEWS_KEY = 'arivu_news_mentions_v1';
const VIDEOS_KEY = 'arivu_news_videos_v1';
const CONTACT_KEY = 'arivu_media_contact_v1';
const GALLERY_KEY = 'arivu_gallery_photos_v1';

export const GALLERY_ALBUMS = [
  'Corporate workshops',
  'Frontline training',
  'Institutions',
  'Social impact',
  'Celebrations and special days',
];

export const DEFAULT_NEWS_ITEMS = [
  {
    id: 'news-1',
    outlet: 'Deccan Herald',
    date: 'March 2025',
    headline: 'Navigating Emotional Wellbeing in Urban Workplaces',
    thumbnail: '/assets/images/corporate-coaching.svg',
    link: 'https://www.instagram.com/arivujrp/',
  },
  {
    id: 'news-2',
    outlet: 'The Hindu · Bengaluru',
    date: 'January 2025',
    headline: 'Helping Students & Parents Manage Academic Pressure Mindfully',
    thumbnail: '/assets/images/school-program.svg',
    link: 'https://www.youtube.com/@ArivuJayanti',
  },
];

export const DEFAULT_VIDEOS = [
  {
    id: 'vid-1',
    title: 'See, Feel, Shine: Understanding Emotional Awareness',
    description: 'An introduction to noticing thoughts and feelings kindly without self-judgment.',
    url: 'https://www.youtube.com/@ArivuJayanti',
  },
  {
    id: 'vid-2',
    title: '5-Minute Grounding Practice for Busy Workdays',
    description: 'A guided breathing and sensory reset you can practise between meetings.',
    url: 'https://www.youtube.com/@ArivuJayanti',
  },
  {
    id: 'vid-3',
    title: 'Supporting Teens Through Exam & Career Pressure',
    description: 'Practical ways parents and educators can foster calm communication at home.',
    url: 'https://www.youtube.com/@ArivuJayanti',
  },
  {
    id: 'vid-4',
    title: 'Emotional Intelligence for People Managers',
    description: 'How self-awareness and empathy build psychological safety in teams.',
    url: 'https://www.youtube.com/@ArivuJayanti',
  },
  {
    id: 'vid-5',
    title: 'Inside Arivu’s Annual Summer Camp Journey',
    description: 'Reflections from over a decade of inclusive community camps in Bengaluru.',
    url: 'https://www.youtube.com/@ArivuJayanti',
  },
];

export const DEFAULT_MEDIA_CONTACT = {
  photo: '/assets/images/jayanthi-portrait.svg',
  name: 'Jayanthi R Prasad',
  email: 'arivujrp@gmail.com',
};

export const DEFAULT_GALLERY_ITEMS = [];

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export const getNewsItems = () => readStore(NEWS_KEY, DEFAULT_NEWS_ITEMS);
export const saveNewsItems = (items) => {
  localStorage.setItem(NEWS_KEY, JSON.stringify(items));
  syncKeyToServer(NEWS_KEY, items);
};
export const resetNewsItems = () => {
  localStorage.removeItem(NEWS_KEY);
  resetKeyOnServer(NEWS_KEY);
  return DEFAULT_NEWS_ITEMS;
};

export const getVideos = () => readStore(VIDEOS_KEY, DEFAULT_VIDEOS);
export const saveVideos = (items) => {
  localStorage.setItem(VIDEOS_KEY, JSON.stringify(items));
  syncKeyToServer(VIDEOS_KEY, items);
};
export const resetVideos = () => {
  localStorage.removeItem(VIDEOS_KEY);
  resetKeyOnServer(VIDEOS_KEY);
  return DEFAULT_VIDEOS;
};

export const getMediaContact = () => readStore(CONTACT_KEY, DEFAULT_MEDIA_CONTACT);
export const saveMediaContact = (contact) => {
  localStorage.setItem(CONTACT_KEY, JSON.stringify(contact));
  syncKeyToServer(CONTACT_KEY, contact);
};
export const resetMediaContact = () => {
  localStorage.removeItem(CONTACT_KEY);
  resetKeyOnServer(CONTACT_KEY);
  return DEFAULT_MEDIA_CONTACT;
};

export const getGalleryItems = () => readStore(GALLERY_KEY, DEFAULT_GALLERY_ITEMS);
export const saveGalleryItems = (items) => {
  localStorage.setItem(GALLERY_KEY, JSON.stringify(items));
  syncKeyToServer(GALLERY_KEY, items);
};
export const resetGalleryItems = () => {
  localStorage.removeItem(GALLERY_KEY);
  resetKeyOnServer(GALLERY_KEY);
  return DEFAULT_GALLERY_ITEMS;
};

export function getGalleryItemImages(item) {
  if (Array.isArray(item?.images) && item.images.length > 0) {
    return item.images.filter(Boolean);
  }
  return item?.src ? [item.src] : [];
}

export function extractYouTubeId(url) {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : null;
}

export function getYouTubeEmbedUrl(url) {
  const id = extractYouTubeId(url);
  if (id) return `https://www.youtube.com/embed/${id}`;
  if (!url) return null;
  const handleMatch = url.match(/youtube\.com\/@([A-Za-z0-9_.-]+)/i);
  if (handleMatch) {
    return `https://www.youtube.com/embed?listType=user_uploads&list=${encodeURIComponent(handleMatch[1])}`;
  }
  return null;
}
