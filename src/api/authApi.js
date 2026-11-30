import { API_URL } from "../config";

/** Logs a coder in through the REST endpoint (login stays REST). Returns { token, user }. */
export async function loginCoder(email, password) {
  const response = await fetch(`${API_URL}/coders/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(body.message || "Login failed. Please try again.");
  }

  return { token: body.token, user: body.data };
}
