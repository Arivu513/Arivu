import { syncKeyToServer, resetKeyOnServer } from './apiSync.js';

const TESTIMONIALS_STORAGE_KEY = 'arivu_testimonials_v1';

export const TESTIMONIAL_CATEGORIES = [
  { value: 'therapy', label: 'Therapy' },
  { value: 'schools', label: 'Schools' },
  { value: 'corporate', label: 'Corporate' },
];

export const DEFAULT_TESTIMONIALS = [
  {
    id: 'test-1',
    category: 'therapy',
    tag: 'Therapy',
    quote:
      '“Working with Jayanthi helped me understand patterns I had carried for years. I always felt heard without judgment.”',
    author: 'A. R.',
    role: 'Individual Therapy Client, Bengaluru',
  },
  {
    id: 'test-2',
    category: 'therapy',
    tag: 'Therapy',
    quote:
      '“The group therapy circle gave me a safe space to practise setting boundaries and realise I was not alone.”',
    author: 'N. S.',
    role: 'Group Therapy Participant',
  },
  {
    id: 'test-3',
    category: 'schools',
    tag: 'Schools',
    quote:
      '“Her workshop for our faculty and students created an immediate, positive shift in how we talk about exam stress.”',
    author: 'Principal M. K.',
    role: 'Educational Institution Partner',
  },
  {
    id: 'test-4',
    category: 'schools',
    tag: 'Schools',
    quote:
      '“Parents left the session feeling reassured and equipped with practical ways to listen to their teenagers.”',
    author: 'R. P.',
    role: 'School Counsellor, Bengaluru',
  },
  {
    id: 'test-5',
    category: 'corporate',
    tag: 'Corporate',
    quote:
      '“Practical, deeply empathetic, and structured. Our leadership team walked away with tools we still use weekly.”',
    author: 'S. V.',
    role: 'HR Lead, Bengaluru',
  },
  {
    id: 'test-6',
    category: 'corporate',
    tag: 'Corporate',
    quote:
      '“1:1 leadership coaching with Jayanthi gave me clarity during a high-pressure organisational transition.”',
    author: 'K. D.',
    role: 'Engineering Manager',
  },
];

export function getTestimonials() {
  try {
    const raw = localStorage.getItem(TESTIMONIALS_STORAGE_KEY);
    if (!raw) return DEFAULT_TESTIMONIALS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_TESTIMONIALS;
  } catch {
    return DEFAULT_TESTIMONIALS;
  }
}

export function saveTestimonials(items) {
  localStorage.setItem(TESTIMONIALS_STORAGE_KEY, JSON.stringify(items));
  syncKeyToServer(TESTIMONIALS_STORAGE_KEY, items);
}

export function resetTestimonials() {
  localStorage.removeItem(TESTIMONIALS_STORAGE_KEY);
  resetKeyOnServer(TESTIMONIALS_STORAGE_KEY);
  return DEFAULT_TESTIMONIALS;
}
