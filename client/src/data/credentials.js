import { syncKeyToServer, resetKeyOnServer } from './apiSync.js';

const CREDENTIALS_STORAGE_KEY = 'arivu_credentials_logos_v1';

export const DEFAULT_CREDENTIALS = [
  {
    id: 'cred-icf',
    name: 'ICF Coaching Methodology',
    logo: '/assets/images/corporate-coaching.svg',
  },
  {
    id: 'cred-ramaiah',
    name: 'M.S. Ramaiah Institutions',
    logo: '/assets/images/school-program.svg',
  },
  {
    id: 'cred-kss',
    name: 'Karnataka Spastics Society',
    logo: '/assets/images/workshop-session.svg',
  },
  {
    id: 'cred-gkvk',
    name: 'GKVK Bengaluru',
    logo: '/assets/images/school-program.svg',
  },
  {
    id: 'cred-arivu',
    name: 'Arivu Clinical Practice',
    logo: '/assets/images/arivu-new-web (1).png',
  },
  {
    id: 'cred-samadana',
    name: 'Samadana Counseling Centre',
    logo: '/assets/images/workshop-session.svg',
  },
];

export function getCredentials() {
  try {
    const raw = localStorage.getItem(CREDENTIALS_STORAGE_KEY);
    if (!raw) return DEFAULT_CREDENTIALS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_CREDENTIALS;
  } catch {
    return DEFAULT_CREDENTIALS;
  }
}

export function saveCredentials(items) {
  localStorage.setItem(CREDENTIALS_STORAGE_KEY, JSON.stringify(items));
  syncKeyToServer(CREDENTIALS_STORAGE_KEY, items);
}

export function resetCredentials() {
  localStorage.removeItem(CREDENTIALS_STORAGE_KEY);
  resetKeyOnServer(CREDENTIALS_STORAGE_KEY);
  return DEFAULT_CREDENTIALS;
}
