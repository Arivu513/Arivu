import { syncKeyToServer, resetKeyOnServer } from './apiSync.js';

const BLOG_STORAGE_KEY = 'arivu_blog_posts_v2';

export const BLOG_CATEGORIES = ['Self-Awareness', 'Relationships', 'Workplace', 'Parenting'];

export const DEFAULT_BLOG_POSTS = [
  {
    id: 'blog-gkvk',
    image: '/assets/images/school-program.svg',
    category: 'Workplace',
    readTime: '4 min read',
    heading: 'Psychotherapy training at the GKVK campus',
    description:
      'Training for students of the B.SC and B.Tech Agriculture programs at the GKVK campus',
    substackUrl: 'https://substack.com/',
  },
  {
    id: 'blog-90-10',
    image: '/assets/images/workshop-session.svg',
    category: 'Self-Awareness',
    readTime: '3 min read',
    heading: '90/10 Again',
    description: "Today's 90/10 principle manifestation in my life",
    substackUrl: 'https://substack.com/',
  },
  {
    id: 'blog-strokes-ta',
    image: '/assets/images/corporate-coaching.svg',
    category: 'Relationships',
    readTime: '5 min read',
    heading: 'The Concept of Strokes: Transactional Analysis',
    description: 'STROKES Transactional Analysis (TA) and the concept of recognition hunger.',
    substackUrl: 'https://substack.com/',
  },
  {
    id: 'blog-impact-trauma',
    image: '/assets/images/jayanthi-portrait.svg',
    category: 'Self-Awareness',
    readTime: '5 min read',
    heading: 'The Impact of Trauma',
    description:
      'Impact of trauma depends not on the intensity of the trauma but the difference between the intensity and the support/holding available for you',
    substackUrl: 'https://substack.com/',
  },
];

export function getBlogPosts() {
  try {
    const raw = localStorage.getItem(BLOG_STORAGE_KEY);
    if (!raw) return DEFAULT_BLOG_POSTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_BLOG_POSTS;
  } catch {
    return DEFAULT_BLOG_POSTS;
  }
}

export function saveBlogPosts(posts) {
  localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(posts));
  syncKeyToServer(BLOG_STORAGE_KEY, posts);
}

export function resetBlogPosts() {
  localStorage.removeItem(BLOG_STORAGE_KEY);
  resetKeyOnServer(BLOG_STORAGE_KEY);
  return DEFAULT_BLOG_POSTS;
}
