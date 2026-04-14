// js/api.js
// Shared helpers for making API calls and managing auth tokens

const BASE_URL = "const BASE_URL = 'https://course-registration-mern.onrender.com/api'"; // Change this if your backend runs on a different port

/**
 * Get the JWT token stored in localStorage.
 */
function getToken() {
  return localStorage.getItem("token");
}

/**
 * Get the logged-in user object from localStorage.
 */
function getUser() {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}

/**
 * Save token and user to localStorage after login/register.
 */
function saveAuth(token, user) {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
}

/**
 * Clear auth data and redirect to login page.
 */
function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "index.html";
}

/**
 * Redirect to the correct dashboard based on role.
 * Call this after login.
 */
function redirectByRole(role) {
  if (role === "ADMIN") {
    window.location.href = "admin.html";
  } else if (role === "TEACHER") {
    window.location.href = "teacher.html";
  } else {
    window.location.href = "student.html";
  }
}

/**
 * Guard: if not logged in, redirect to login.
 * Call at the top of protected pages.
 */
function requireAuth() {
  if (!getToken()) {
    window.location.href = "index.html";
  }
}

/**
 * Guard: if not the right role, redirect to login.
 */
function requireRole(role) {
  requireAuth();
  const user = getUser();
  if (!user || user.role !== role) {
    window.location.href = "index.html";
  }
}

/**
 * Show an alert message inside a given container element.
 * @param {HTMLElement} el   - Container to place the alert in
 * @param {string} message   - Message text
 * @param {'success'|'error'|'info'} type - Alert type
 */
function showAlert(el, message, type = "info") {
  el.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
  // Auto-clear after 4 seconds
  setTimeout(() => { el.innerHTML = ""; }, 4000);
}

/**
 * Central fetch wrapper — adds Authorization header automatically.
 * @param {string} path         - API path, e.g. "/courses"
 * @param {object} options      - Fetch options (method, body, etc.)
 * @returns {Promise<object>}   - Parsed JSON response
 */
async function apiFetch(path, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
    ...(options.headers || {}),
  };

  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, { ...options, headers });
  } catch (networkError) {
    // fetch() itself threw — server is likely not running
    throw new Error("Cannot reach the server. Make sure the backend is running on port 5000.");
  }

  let data;
  try {
    data = await res.json();
  } catch (e) {
    throw new Error("Server returned an unexpected response.");
  }

  if (!res.ok) {
    // Use server's message string, or fall back safely
    throw new Error(
      typeof data.message === "string" ? data.message : "Something went wrong"
    );
  }

  return data;
}
