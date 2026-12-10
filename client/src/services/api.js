const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function submitJoinRequest(data) {
  const res = await fetch(`${API_URL}/api/join-requests`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  const body = await res.json().catch(() => ({}));

  if (!res.ok) {
    const detail = body.errors?.map((e) => e.message).join(', ');
    throw new Error(detail || body.message || 'Something went wrong. Please try again.');
  }
  return body;
}