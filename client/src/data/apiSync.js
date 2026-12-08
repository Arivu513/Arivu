export const HYDRATED_EVENT = 'arivu:data-hydrated';
export const ADMIN_UNAUTHORIZED_EVENT = 'arivu:admin-unauthorized';
const ADMIN_TOKEN_KEY = 'arivu_admin_token';
const ADMIN_EXPIRES_KEY = 'arivu_admin_expires_at';

export function getAdminToken() {
  try {
    const token = sessionStorage.getItem(ADMIN_TOKEN_KEY);
    const exp = Number(sessionStorage.getItem(ADMIN_EXPIRES_KEY) || 0);
    if (!token || !exp || Date.now() >= exp) {
      clearAdminSession();
      return null;
    }
    return token;
  } catch {
    return null;
  }
}

export function getAdminExpiresAt() {
  try {
    const exp = Number(sessionStorage.getItem(ADMIN_EXPIRES_KEY) || 0);
    return exp > Date.now() ? exp : 0;
  } catch {
    return 0;
  }
}

export function setAdminSession(token, expiresAt) {
  try {
    sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
    sessionStorage.setItem(ADMIN_EXPIRES_KEY, String(expiresAt));
    sessionStorage.removeItem('arivu_admin_auth');
  } catch {
    // ignore storage errors
  }
}

export function clearAdminSession() {
  try {
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    sessionStorage.removeItem(ADMIN_EXPIRES_KEY);
    sessionStorage.removeItem('arivu_admin_auth');
  } catch {
    // ignore storage errors
  }
}

export async function hydrateAllFromServer() {
  try {
    const res = await fetch('/api/content');
    if (!res.ok) return false;
    const json = await res.json();
    if (!json?.ok || !json.data) return false;

    let updated = false;
    for (const [key, value] of Object.entries(json.data)) {
      if (value !== undefined && value !== null) {
        localStorage.setItem(key, JSON.stringify(value));
        updated = true;
      }
    }
    if (updated) {
      window.dispatchEvent(new CustomEvent(HYDRATED_EVENT));
    }
    return true;
  } catch {
    return false;
  }
}

export async function syncKeyToServer(key, data) {
  try {
    const token = getAdminToken();
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch(`/api/content/${encodeURIComponent(key)}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify({ data }),
    });
    if (res.status === 401) {
      clearAdminSession();
      window.dispatchEvent(new CustomEvent(ADMIN_UNAUTHORIZED_EVENT));
    }
  } catch (err) {
    console.warn('MongoDB sync failed for', key, err);
  }
}

export async function resetKeyOnServer(key) {
  try {
    const token = getAdminToken();
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    const res = await fetch(`/api/content/${encodeURIComponent(key)}`, {
      method: 'DELETE',
      headers,
    });
    if (res.status === 401) {
      clearAdminSession();
      window.dispatchEvent(new CustomEvent(ADMIN_UNAUTHORIZED_EVENT));
    }
  } catch (err) {
    console.warn('MongoDB reset failed for', key, err);
  }
}

export async function submitToServer(type, payload) {
  try {
    const res = await fetch('/api/submissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, payload }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
