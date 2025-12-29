// src/api/auth.js
const API_URL = import.meta.env.VITE_API_URL;

// Save token and calculate expiration
export function saveToken(token, expiresInMs) {
  localStorage.setItem("token", token);
  if (expiresInMs) {
    const expiry = new Date().getTime() + expiresInMs;
    localStorage.setItem("tokenExpiry", expiry);
  }
}

// Get token and check expiration
export function getToken() {
  const token = localStorage.getItem("token");
  const expiry = localStorage.getItem("tokenExpiry");

  if (!token) return null;

  if (expiry && new Date().getTime() > parseInt(expiry)) {
    logout();
    return null;
  }

  return token;
}

// Login function with proper error handling
export async function login(username, password) {
  try {
    const res = await fetch(`${API_URL}/api/auth/signin`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.message || "Login failed");
    }

    const data = await res.json();
    saveToken(data.token);
    return data;
  } catch (err) {
    console.error("Login error:", err);
    throw new Error("Login failed: " + err.message);
  }
}

// Logout function
export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("tokenExpiry");
  window.location.href = "/login";
}

// Fetch wrapper to include JWT automatically
export async function fetchWithAuth(endpoint, options = {}) {
  const token = getToken();
  if (!token) throw new Error("Not authenticated");

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
    ...options.headers,
  };

  const res = await fetch(`${API_URL}${endpoint}`, { ...options, headers });

  if (!res.ok) {
    if (res.status === 401) logout();
    const errorText = await res.text().catch(() => res.statusText);
    throw new Error(`API request failed: ${errorText}`);
  }

  return res.json();
}
