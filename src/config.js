// Base URL of the backend. In development the Vite dev server proxies /graphql and
// /coders to the backend (see vite.config.js), so the default is the current origin.
// Set VITE_API_URL (e.g. in .env.local) to talk to a backend directly instead.
export const API_URL = import.meta.env.VITE_API_URL || window.location.origin;
export const GRAPHQL_URL = `${API_URL}/graphql`;
