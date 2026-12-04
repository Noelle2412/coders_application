import dotenv from "dotenv";

const API_BASE_URL = "http://localhost:3000";

/**
 * Sends an HTTP request to the backend API.
 * Automatically attaches JSON headers and the stored auth token when available.
 */
export async function apiRequest(endpoint, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  try {
    const storedUser = localStorage.getItem("current_user");
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      if (parsed?.token && !headers.Authorization) {
        headers.Authorization = `Bearer ${parsed.token}`;
      }
    }
  } catch {
    // Ignore localStorage parse errors
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message || `Request failed with status ${response.status}`,
    );
  }

  return data;
}
