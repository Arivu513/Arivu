import { syncKeyToServer, resetKeyOnServer } from './apiSync.js';

const UPCOMING_STORAGE_KEY = 'arivu_upcoming_events_v2';
const PAST_STORAGE_KEY = 'arivu_past_events_v1';

export const DEFAULT_UPCOMING_EVENTS = [
  {
    id: 'emotional-regulation',
    image: '/assets/images/workshop-session.svg',
    audience: 'Individuals',
    eventDate: '2026-12-20',
    date: '20 Dec 2026',
    time: '10:00 AM – 12:30 PM IST',
    mode: 'Offline',
    venue: 'Arivu, 720, 8th Main Rd, 3rd Phase, J. P. Nagar, Bengaluru',
    meetingLink: '',
    seatsLeft: '12 seats left',
    title: 'Emotional Regulation & Mindful Resilience',
    description:
      'A guided half-day circle on understanding stress triggers, nervous system grounding, and daily self-care.',
    cardClass: 'card-sage',
  },
  {
    id: 'mindful-parenting',
    image: '/assets/images/school-program.svg',
    audience: 'Institutions',
    eventDate: '2027-01-10',
    date: '10 Jan 2027',
    time: '4:00 PM – 5:30 PM IST',
    mode: 'Online',
    venue: '',
    meetingLink: 'https://meet.google.com/arivu-parenting-session',
    seatsLeft: '20 seats left',
    title: 'Mindful Parenting & Adolescent Communication',
    description:
      'Practical tools for parents and educators to build calm communication, trust, and healthy boundaries with teens.',
    cardClass: 'card-gold',
  },
  {
    id: 'resilient-teams',
    image: '/assets/images/corporate-coaching.svg',
    audience: 'Businesses',
    eventDate: '2027-01-24',
    date: '24 Jan 2027',
    time: '2:00 PM – 5:00 PM IST',
    mode: 'Offline',
    venue: 'Arivu, 720, 8th Main Rd, 3rd Phase, J. P. Nagar, Bengaluru',
    meetingLink: '',
    seatsLeft: '10 seats left',
    title: 'Resilient Leadership & Workplace Wellbeing',
    description:
      'Experiential half-day workshop for people managers and HR leads on emotional intelligence and burnout prevention.',
    cardClass: 'card-lavender',
  },
];

export const DEFAULT_PAST_EVENTS = [
  {
    id: 'kss-summer-camp',
    name: 'Summer Camp at Karnataka Spastics Society',
    date: 'April 2025',
    audience: 'CSR · Children with Special Needs & Underserved Youth',
    outcome:
      'Delivered creative, sensory, and confidence-building camp sessions for children who are autistic, have Down syndrome, are physically challenged, or from underserved backgrounds.',
    photos: [
      {
        src: '/assets/images/workshop-session.svg',
        alt: 'Summer Camp at Karnataka Spastics Society activity session',
        caption: 'Karnataka Spastics Society Summer Camp · Group Activity',
      },
      {
        src: '/assets/images/school-program.svg',
        alt: 'Karnataka Spastics Society camp facilitation',
        caption: 'Karnataka Spastics Society Summer Camp · Guided Reflection',
      },
    ],
  },
  {
    id: 'elevate-25',
    name: "Elevate '25 — Outbound Youth Camp",
    date: 'April 2025',
    audience: 'Institutions · 9th & 10th Grade Students',
    outcome:
      'Built teamwork, self-confidence, and emotional resilience through an adventure and personality-development camp at RAC Outbound, Chikkaballapur.',
    photos: [
      {
        src: '/assets/images/school-program.svg',
        alt: "Elevate '25 camp at RAC Outbound, Chikkaballapur",
        caption: "Elevate '25 · RAC Outbound, Chikkaballapur",
      },
      {
        src: '/assets/images/workshop-session.svg',
        alt: "Elevate '25 student personality development circle",
        caption: "Elevate '25 · Student Growth Circle",
      },
    ],
  },
  {
    id: 'gkvk-training',
    name: 'GKVK Agriculture Student Training',
    date: 'April 2025',
    audience: 'Institutions · University Agriculture Students',
    outcome:
      'Strengthened communication, stress management, and career readiness for undergraduate and postgraduate agriculture students.',
    photos: [
      {
        src: '/assets/images/school-program.svg',
        alt: 'GKVK agriculture student training workshop',
        caption: 'GKVK Campus · Student Training Session',
      },
      {
        src: '/assets/images/corporate-coaching.svg',
        alt: 'GKVK interactive group exercise',
        caption: 'GKVK Campus · Group Exercise',
      },
    ],
  },
  {
    id: 'agri-college-may-25',
    name: 'Agricultural Science College Workshop',
    date: 'May 2025',
    audience: 'Institutions · Agricultural Science Students',
    outcome:
      'Equipped students with practical emotional regulation, focus, and collaborative problem-solving skills for academic and field challenges.',
    photos: [
      {
        src: '/assets/images/school-program.svg',
        alt: 'Agricultural Science College workshop May 2025',
        caption: 'Agricultural Science College · May 2025 Workshop',
      },
      {
        src: '/assets/images/workshop-session.svg',
        alt: 'Agricultural Science College student dialogue',
        caption: 'Agricultural Science College · Interactive Dialogue',
      },
    ],
  },
];

export function formatReadableDate(isoDate) {
  if (!isoDate) return '';
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getUpcomingEvents() {
  try {
    const raw = localStorage.getItem(UPCOMING_STORAGE_KEY);
    if (!raw) return DEFAULT_UPCOMING_EVENTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_UPCOMING_EVENTS;
  } catch {
    return DEFAULT_UPCOMING_EVENTS;
  }
}

export function saveUpcomingEvents(events) {
  localStorage.setItem(UPCOMING_STORAGE_KEY, JSON.stringify(events));
  syncKeyToServer(UPCOMING_STORAGE_KEY, events);
}

export function resetUpcomingEvents() {
  localStorage.removeItem(UPCOMING_STORAGE_KEY);
  resetKeyOnServer(UPCOMING_STORAGE_KEY);
  return DEFAULT_UPCOMING_EVENTS;
}

export function getPastEvents() {
  try {
    const raw = localStorage.getItem(PAST_STORAGE_KEY);
    if (!raw) return DEFAULT_PAST_EVENTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_PAST_EVENTS;
  } catch {
    return DEFAULT_PAST_EVENTS;
  }
}

export function savePastEvents(events) {
  localStorage.setItem(PAST_STORAGE_KEY, JSON.stringify(events));
  syncKeyToServer(PAST_STORAGE_KEY, events);
}

export function resetPastEvents() {
  localStorage.removeItem(PAST_STORAGE_KEY);
  resetKeyOnServer(PAST_STORAGE_KEY);
  return DEFAULT_PAST_EVENTS;
}

/**
 * Splits events by today's date:
 * - Events with eventDate >= today stay in `upcoming`
 * - Events whose eventDate < today automatically move into `past` (before manually added past case studies)
 */
export function getClassifiedEvents() {
  const today = getTodayIso();
  const allUpcoming = getUpcomingEvents();
  const manualPast = getPastEvents();

  const upcoming = [];
  const autoMovedPast = [];

  allUpcoming.forEach((ev) => {
    const iso = ev.eventDate;
    if (iso && /^\d{4}-\d{2}-\d{2}$/.test(iso) && iso < today) {
      autoMovedPast.push({
        id: `auto-past-${ev.id}`,
        name: ev.title,
        date: ev.date || formatReadableDate(iso),
        audience: `${ev.audience} · ${ev.mode}`,
        outcome: ev.description,
        photos: [
          {
            src: ev.image || '/assets/images/workshop-session.svg',
            alt: ev.title,
            caption: `${ev.title} (${ev.date || formatReadableDate(iso)})`,
          },
        ],
      });
    } else {
      upcoming.push(ev);
    }
  });

  return {
    upcoming,
    autoMovedPast,
    past: [...autoMovedPast, ...manualPast],
  };
}
