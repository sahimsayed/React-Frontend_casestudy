/*
  auth.js
  Hinglish: Ye file demo authentication manage karti hai.
  Signup par user localStorage mein save hota hai.
  Login par email aur password match kiye jaate hain.
  Note: Ye sirf frontend demonstration ke liye hai.
*/

const USERS_KEY = "frontend_demo_users";
const SESSION_KEY = "frontend_demo_session";

const readStoredJson = (key, fallback) => {
  const value = localStorage.getItem(key);

  if (!value) {
    return fallback;
  }

  try {
    return JSON.parse(value);
  } catch (error) {
    if (!(error instanceof SyntaxError)) {
      throw error;
    }

    console.warn(`Ignoring invalid JSON in localStorage key "${key}".`, error);
    localStorage.removeItem(key);
    return fallback;
  }
};

const hashPassword = async (password) => {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

// Registered users ki list retrieve karna
export const getUsers = () => {
  const users = readStoredJson(USERS_KEY, []);
  return Array.isArray(users) ? users : [];
};

// Naya user register karna
export const registerUser = async (userData) => {
  const users = getUsers();

  const exists = users.some(
    (user) => user.email === userData.email.toLowerCase()
  );

  if (exists) {
    return { success: false, message: "Email already registered." };
  }

  const passwordHash = await hashPassword(userData.password);

  users.push({
    name: userData.name,
    passwordHash,
    email: userData.email.toLowerCase()
  });

  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return { success: true };
};

// User login verify karna
export const loginUser = async (email, password) => {
  const users = getUsers();
  const passwordHash = await hashPassword(password);

  const user = users.find(
    (item) =>
      item.email === email.toLowerCase() &&
      item.passwordHash === passwordHash
  );

  if (!user) {
    return {
      success: false,
      message: "Invalid email or password."
    };
  }

  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({
      name: user.name,
      email: user.email
    })
  );

  return { success: true };
};

// Current logged-in user retrieve karna
export const getCurrentUser = () => {
  const user = readStoredJson(SESSION_KEY, null);
  return user && typeof user === "object" ? user : null;
};

// Logout karna
export const logoutUser = () => {
  localStorage.removeItem(SESSION_KEY);
};

// Check karna user logged in hai ya nahi
export const isAuthenticated = () => {
  return Boolean(getCurrentUser());
};
