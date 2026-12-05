import { syncKeyToServer, resetKeyOnServer } from './apiSync.js';

const TEAM_STORAGE_KEY = 'arivu_team_members_v1';

export const DEFAULT_TEAM_MEMBERS = [
  {
    id: 'jayanthi-r-prasad',
    name: 'Jayanthi R Prasad',
    role: 'Founder & Lead Psychotherapist',
    photo: '/assets/images/jayanthi-portrait.svg',
    qualifications: 'M.Sc. Counselling Psychology · ICF Coaching Methodology',
    specialisations:
      'Psychotherapy, Trauma & Emotional Healing, Teacher & Leadership Training (NLP, Psychodrama, Transactional Analysis)',
    languages: 'English, Kannada, Hindi',
    tags: ['Businesses', 'Individuals'],
    bio: 'A seasoned psychotherapist, educator, and trainer in mental health, coaching, and personal development with more than a decade of experience. Jayanthi has trained over 5,000 teachers across South India, serves as a consultant to M.S. Ramaiah Institutions, and integrates NLP, Psychodrama, and Transactional Analysis to help individuals and leaders create grounded, lasting change.',
  },
  {
    id: 'expert-2',
    name: 'Counselling Psychologist',
    role: 'Individual & Young Adult Therapist',
    photo: '/assets/images/jayanthi-portrait.svg',
    qualifications: 'M.Sc. Counselling Psychology · Trauma-Informed Care',
    specialisations: 'Anxiety, Stress Management, Young Adults & Workplace Wellbeing',
    languages: 'English, Kannada, Hindi',
    tags: ['Individuals', 'Businesses'],
    bio: 'Supports adults and young professionals navigating anxiety, burnout, life transitions, and interpersonal challenges with evidence-based psychotherapy and practical emotional regulation tools.',
  },
  {
    id: 'expert-3',
    name: 'Child & Family Specialist',
    role: 'Child, Adolescent & Family Counsellor',
    photo: '/assets/images/jayanthi-portrait.svg',
    qualifications: 'M.Sc. Psychology · Child & Adolescent Guidance',
    specialisations: 'Children, Teens, Parenting, Learning & School Support',
    languages: 'English, Kannada',
    tags: ['Individuals'],
    bio: 'Works closely with children, adolescents, and parents on emotional confidence, study skills, family communication, and managing academic or developmental transitions.',
  },
  {
    id: 'expert-4',
    name: 'Leadership & Workplace Trainer',
    role: 'Organisational Coach & Facilitator',
    photo: '/assets/images/jayanthi-portrait.svg',
    qualifications: 'Behavioural Training & Coaching Certification',
    specialisations: 'Team Effectiveness, Frontline Training & Workplace Resilience',
    languages: 'English, Hindi',
    tags: ['Businesses'],
    bio: 'Facilitates experiential organisational workshops, frontline soft-skills cohorts, and leadership development programmes focused on communication, morale, and sustainable performance.',
  },
];

export function getTeamMembers() {
  try {
    const raw = localStorage.getItem(TEAM_STORAGE_KEY);
    if (!raw) return DEFAULT_TEAM_MEMBERS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_TEAM_MEMBERS;
  } catch {
    return DEFAULT_TEAM_MEMBERS;
  }
}

export function saveTeamMembers(members) {
  localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(members));
  syncKeyToServer(TEAM_STORAGE_KEY, members);
}

export function resetTeamMembers() {
  localStorage.removeItem(TEAM_STORAGE_KEY);
  resetKeyOnServer(TEAM_STORAGE_KEY);
  return DEFAULT_TEAM_MEMBERS;
}
