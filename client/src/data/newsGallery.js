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

export const DEFAULT_GALLERY_ITEMS = [
  {
    id: 'gal-1',
    album: 'Corporate workshops',
    title: 'Leadership & Emotional Resilience Workshop',
    caption: 'Bengaluru Corporate Partner · February 2025',
    src: '/assets/images/corporate-coaching.svg',
  },
  {
    id: 'gal-2',
    album: 'Frontline training',
    title: 'Frontline & Hospitality Soft-Skills Batch',
    caption: 'Stewards & Service Teams (including Indian Railways batches) · 2024',
    src: '/assets/images/workshop-session.svg',
  },
  {
    id: 'gal-3',
    album: 'Institutions',
    title: 'GKVK & Agricultural Science College Session',
    caption: 'GKVK / Agricultural Science College · April–May 2025',
    src: '/assets/images/school-program.svg',
  },
  {
    id: 'gal-4',
    album: 'Institutions',
    title: 'MBA & PUC Student Development (Kalladka)',
    caption: 'MBA & PUC Students at Kalladka · 2024–2025',
    src: '/assets/images/school-program.svg',
  },
  {
    id: 'gal-5',
    album: 'Social impact',
    title: 'Karnataka Spastics Society Summer Camp',
    caption: 'Karnataka Spastics Society, Bengaluru · April 2025',
    src: '/assets/images/workshop-session.svg',
  },
  {
    id: 'gal-6',
    album: 'Celebrations and special days',
    title: 'World Mental Health Day Community Circle',
    caption: 'Arivu Centre, JP Nagar · October 2024',
    src: '/assets/images/workshop-session.svg',
  },
];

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

export function extractYouTubeId(url) {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : null;
}
