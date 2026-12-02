const API_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');
const USER_ID = import.meta.env.VITE_USER_ID || '22222222-2222-2222-2222-222222222222';

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', 'X-User-ID': USER_ID, ...options.headers },
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    const error = new Error(payload?.detail || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return payload;
}

export const getEvents = (search = '') => request(`/api/events${search ? `?search=${encodeURIComponent(search)}` : ''}`);
export const getEvent = (id) => request(`/api/events/${encodeURIComponent(id)}`);
export const getRegistrations = () => request('/api/me/registrations');
export const registerForEvent = (event_id) => request('/api/registrations', { method: 'POST', body: JSON.stringify({ event_id }) });
export { API_URL };
