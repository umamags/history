const API_BASE = import.meta.env.VITE_API_BASE ?? '';

export async function fetchJourney() {
  const res = await fetch(`${API_BASE}/api/journey`);
  if (!res.ok) throw new Error(`API returned ${res.status}`);
  const body = await res.json();
  return body.data;
}
