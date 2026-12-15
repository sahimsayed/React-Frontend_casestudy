// Demo auth aur profile service: localStorage mein accounts, session aur user details manage karti hai.
// Browser-only demo hai; production authentication ya sensitive data ke liye secure system nahi hai.
/*
  Ye file demo authentication manage karti hai.
  Signup par user localStorage mein save hota hai.
  Login par email aur password match kiye jaate hain.
  Note: Ye sirf frontend demonstration ke liye hai.
*/

// Accounts per-user list mein hain; session current login hai; details existing profile compatibility key hai.
const USERS_KEY = "frontend_demo_users";
const SESSION_KEY = "frontend_demo_session";
const DETAILS_KEY = "frontend_user_details";

// UserDetails aur Welcome dono dropdown ke liye ye shared options import karte hain.
export const DEPARTMENTS = [
  "Engineering",
  "Human Resources",
  "Finance",
  "Marketing",
  "Operations"
];

// Stored JSON padhta hai; missing value par fallback deta hai aur malformed JSON log karke hata deta hai.
// SyntaxError ke alawa errors caller tak pahunchte hain.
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

// Signup/login ke password ko Web Crypto SHA-256 se hex digest mein badalta hai; plaintext save nahi hota.
const hashPassword = async (password) => {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

// Registered users ki list retrieve karna
// registerUser, loginUser aur profile helpers stored accounts ki array yahan se lete hain.
export const getUsers = () => {
  const users = readStoredJson(USERS_KEY, []);
  return Array.isArray(users) ? users : [];
};

// Naya user register karna
// Signup isse duplicate email check karke lowercase email aur password hash ke saath account save karta hai.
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
// Login aur Signup email/hash match par name-email session banate hain; galat credentials par message milta hai.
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
// Navbar aur baaki helpers current session padte hain; valid object na mile to null milta hai.
export const getCurrentUser = () => {
  const user = readStoredJson(SESSION_KEY, null);
  return user && typeof user === "object" ? user : null;
};

// UserDetails aur Welcome session email se account aur matching legacy details nikalte hain.
// Account mein saved profile ho to use priority milti hai; missing fields empty rehte hain.
export const getCurrentProfile = () => {
  const session = getCurrentUser();
  if (!session?.email) return null;

  const account = getUsers().find((user) => user.email === session.email);
  const details = readStoredJson(DETAILS_KEY, null);
  const matchingDetails = typeof details?.email === "string" &&
    details.email.toLowerCase() === session.email.toLowerCase()
    ? details
    : null;
  const savedProfile = account?.phone !== undefined || account?.department !== undefined;

  return {
    name: (savedProfile ? account?.name : matchingDetails?.name) || session.name || "",
    email: session.email,
    phone: (savedProfile ? account?.phone : matchingDetails?.phone) || "",
    department: (savedProfile ? account?.department : matchingDetails?.department) || ""
  };
};

// UserDetails/Welcome ke form se required values aur exact 10-digit phone validate karta hai.
// Existing account ka name/phone/department, compatibility details aur session name update karta hai.
// Email session se li jati hai aur baaki account fields, jaise passwordHash, preserve hote hain.
export const saveCurrentProfile = (profile) => {
  const session = getCurrentUser();
  if (!session?.email) {
    throw new Error("Your session has expired. Please sign in again.");
  }

  const name = profile.name.trim();
  const phone = profile.phone.trim();
  const department = profile.department.trim();
  if (!name || !phone || !department) {
    throw new Error("Please complete all required fields.");
  }
  if (!/^[0-9]{10}$/.test(phone)) {
    throw new Error("Please enter a valid 10-digit mobile number.");
  }

  const users = getUsers();
  const index = users.findIndex((user) => user.email === session.email);
  if (index === -1) {
    throw new Error("Your account could not be found. Please sign in again.");
  }

  const updatedProfile = { name, email: session.email, phone, department };
  users[index] = { ...users[index], name, phone, department };
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  localStorage.setItem(DETAILS_KEY, JSON.stringify(updatedProfile));
  localStorage.setItem(SESSION_KEY, JSON.stringify({ ...session, name }));
  return updatedProfile;
};

// Logout karna
// Navbar aur ThankYou logout par sirf session hatate hain; accounts aur profile saved rehte hain.
export const logoutUser = () => {
  localStorage.removeItem(SESSION_KEY);
};

// Check karna user logged in hai ya nahi
// App root redirect aur ProtectedRoute session ki presence se login status check karte hain.
export const isAuthenticated = () => {
  return Boolean(getCurrentUser());
};
