export const HYDRATED_EVENT = 'arivu:data-hydrated';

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
    await fetch(`/api/content/${encodeURIComponent(key)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data }),
    });
  } catch (err) {
    console.warn('MongoDB sync failed for', key, err);
  }
}

export async function resetKeyOnServer(key) {
  try {
    await fetch(`/api/content/${encodeURIComponent(key)}`, {
      method: 'DELETE',
    });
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
