export const API_BASE = (
  process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000'
).replace(/\/+$/, '');

export async function parseJsonSafe(response) {
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return response.json();
  }
  const text = await response.text();
  return { message: text || response.statusText };
}
