// Jest tests auth service ke profile loading, saving aur validation behavior ko check karte hain.
// Imported auth functions wahi hain jo UserDetails, Welcome aur logout flow use karte hain.
import { getCurrentProfile, saveCurrentProfile, logoutUser } from "./auth";

// Har test ke liye sample localStorage keys aur account/session fixtures taiyar hain.
const usersKey = "frontend_demo_users";
const sessionKey = "frontend_demo_session";
const detailsKey = "frontend_user_details";
const user = { name: "Original Name", email: "one@example.com", passwordHash: "hash" };
const session = { name: user.name, email: user.email };

// Jest har test se pehle isolated storage state banata hai, taaki tests ek doosre par depend na karein.
beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(usersKey, JSON.stringify([user]));
  localStorage.setItem(sessionKey, JSON.stringify(session));
});

// Purani details sirf matching email ko milni chahiye, doosre account ko nahi.
test("loads legacy details only for the matching account", () => {
  localStorage.setItem(detailsKey, JSON.stringify({
    name: "Saved Name", email: user.email, phone: "1234567890", department: "Finance"
  }));
  expect(getCurrentProfile()).toEqual({
    name: "Saved Name", email: user.email, phone: "1234567890", department: "Finance"
  });

  localStorage.setItem(sessionKey, JSON.stringify({ name: "Other", email: "other@example.com" }));
  expect(getCurrentProfile()).toEqual({
    name: "Other", email: "other@example.com", phone: "", department: ""
  });
});

// Save ke baad credentials aur session sahi rahen aur logout ke baad account profile dobara mil sake.
test("saves the profile per account and preserves credentials and session", () => {
  const profile = { name: " New Name ", phone: "1234567890", department: " Finance " };
  expect(saveCurrentProfile(profile)).toEqual({
    name: "New Name", email: user.email, phone: "1234567890", department: "Finance"
  });
  expect(JSON.parse(localStorage.getItem(usersKey))[0].passwordHash).toBe("hash");
  expect(JSON.parse(localStorage.getItem(sessionKey)).name).toBe("New Name");
  logoutUser();
  localStorage.setItem(detailsKey, JSON.stringify({ email: "other@example.com" }));
  localStorage.setItem(sessionKey, JSON.stringify({ name: "New Name", email: user.email }));
  expect(getCurrentProfile()).toEqual({
    name: "New Name", email: user.email, phone: "1234567890", department: "Finance"
  });
});

// Invalid form save reject kare aur existing stored account ko badle nahi.
test("rejects missing fields and invalid mobile numbers without saving", () => {
  expect(() => saveCurrentProfile({ name: " ", phone: "1234567890", department: "Finance" }))
    .toThrow("Please complete all required fields.");
  expect(() => saveCurrentProfile({ name: "Name", phone: "123456789a", department: "Finance" }))
    .toThrow("Please enter a valid 10-digit mobile number.");
  expect(JSON.parse(localStorage.getItem(usersKey))).toEqual([user]);
  expect(localStorage.getItem(detailsKey)).toBeNull();
});
