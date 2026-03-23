const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const getStoredToken = () => {
  if (typeof window === "undefined") {
    return null;
  }

  const storedValue = window.localStorage.getItem("nextdesk.auth.session");

  if (!storedValue) {
    return null;
  }

  try {
    const session = JSON.parse(storedValue) as { token?: string };
    return session.token ?? null;
  } catch {
    window.localStorage.removeItem("nextdesk.auth.session");
    return null;
  }
};

type RequestOptions = RequestInit & {
  auth?: boolean;
};

const getHeaders = (auth: boolean, initHeaders?: HeadersInit) => {
  const headers = new Headers(initHeaders);
  headers.set("Content-Type", "application/json");

  if (auth) {
    const token = getStoredToken();

    if (!token) {
      throw new Error("You are not logged in. Please sign in to continue.");
    }

    headers.set("Authorization", `Bearer ${token}`);
  }

  return headers;
};

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL is not configured.");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: getHeaders(Boolean(options.auth), options.headers),
    cache: "no-store"
  });

  const payload = (await response.json().catch(() => null)) as { success?: boolean; message?: string; data?: T } | null;

  if (!response.ok || !payload?.success) {
    throw new Error(payload?.message || "Request failed.");
  }

  return payload.data as T;
}
