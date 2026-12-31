export const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export type Listing = {
  _id: string;
  title: string;
  description: string;
  price: number;
  condition: string;
  location: string;
  images: string[];
  category?: { name: string };
};

export async function authFetch(path: string, method = "GET", body?: object) {
  const tokenResponse = await fetch("/api/auth/token");
  const { token } = await tokenResponse.json();
  const res = await fetch(`${API}${path}`, {
    method,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Request failed");
  return json;
}