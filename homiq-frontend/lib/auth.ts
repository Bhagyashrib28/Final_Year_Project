export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";
export async function authRequest<T = any>(path: string, body?: unknown, token?: string): Promise<T> {
  const response = await fetch(`${API_URL}/auth/${path}`, {
    method: body ? "POST" : "GET",
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.detail || Object.values(data).flat().join(" ") || "Request failed.");
  return data;
}
export function saveAuth(data: { access: string; refresh: string; user: unknown }) {
  sessionStorage.setItem("homiq_access", data.access);
  sessionStorage.setItem("homiq_refresh", data.refresh);
  sessionStorage.setItem("homiq_user", JSON.stringify(data.user));
}
