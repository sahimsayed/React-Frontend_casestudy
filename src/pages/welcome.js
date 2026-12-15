// Protected /welcome dashboard profile, API statistics, search aur users table dikhata hai.
// Neeche commented-out purana dashboard example active code nahi hai.
// Ye Welcome page hai.
// useEffect page load hone par API call karta hai.
// Axios se JSONPlaceholder users fetch hote hain.
// Data table mein display hota hai aur loading/error handle hota hai.


/*
   Main dashboard component.
  Axios se JSONPlaceholder users fetch karta hai.
  Search, sorting aur user information table display karta hai.
*/

// React hooks state, API effect aur filtered list sambhalte hain; useNavigate route badalta hai.
// Navbar child hai, API service external users laati hai, auth service local profile sambhalti hai.
// Dashboard.css navbar, profile, cards, table aur responsive layout style karta hai.
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { fetchUsers } from "../services/api";
import { DEPARTMENTS, getCurrentProfile, saveCurrentProfile } from "../services/auth";
import "../styles/Dashboard.css";

// App ProtectedRoute ke through Welcome render karta hai; Complete Journey /thank-you kholta hai.
function Welcome() {
  const navigate = useNavigate();

  // API data/loading/error aur table search/sort ki values alag state mein rehti hain.
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  // Profile localStorage se pehli render par milti hai; draft unsaved edits aur profileError feedback rakhta hai.
  const [profile, setProfile] = useState(() => getCurrentProfile());
  const [draft, setDraft] = useState(null);
  const [profileError, setProfileError] = useState("");

  // Submit par auth helper validation aur persistence karta hai; success par profile aur Navbar turant update hote hain.
  // Error aaye to draft bana rehta hai; Cancel draft hata kar purani saved profile dikhata hai.
  const saveProfile = (event) => {
    event.preventDefault();
    try {
      setProfile(saveCurrentProfile(draft));
      setDraft(null);
      setProfileError("");
    } catch (err) {
      setProfileError(err.message || "Unable to save your profile. Please try again.");
    }
  };

  // Component load hone par API call karna
  // useEffect mount par API call karta hai; loading aur error states table feedback control karte hain.
  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        setError("Unable to fetch users. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  // Search aur sorting ke basis par data filter karna
  // useMemo sirf users, search ya sortOrder badalne par name/email/company filter aur name sort dobara karta hai.
  const filteredUsers = useMemo(() => {
    return users
      .filter((user) => {
        const keyword = search.toLowerCase();

        return (
          user.name.toLowerCase().includes(keyword) ||
          user.email.toLowerCase().includes(keyword) ||
          user.company.name.toLowerCase().includes(keyword)
        );
      })
      .sort((a, b) => {
        return sortOrder === "asc"
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      });
  }, [users, search, sortOrder]);

  // Unique companies aur cities count karna
  // Set API users ki unique companies aur cities gin kar stats cards ko numbers deta hai.
  const totalCompanies = new Set(
    users.map((user) => user.company.name)
  ).size;

  const totalCities = new Set(
    users.map((user) => user.address.city)
  ).size;

  // Navbar ko profile name prop milta hai; edit form email read-only aur existing custom department preserve karta hai.
  // Neeche table filtered API data se banti hai, profile data se nahi; retry page reload karta hai.
  return (
    <div className="dashboard-page">
      <Navbar userName={profile?.name} />

      <main className="dashboard-content">
        <div className="dashboard-heading">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h1>Welcome to your Dashboard!</h1>
            <p>Here are the users fetched from the API.</p>
          </div>

          <button
            className="primary-btn"
            onClick={() => navigate("/thank-you")}
          >
            Complete Journey →
          </button>
        </div>

        <section className="profile-card" aria-labelledby="profile-title">
          <div className="profile-heading">
            <div>
              <h2 id="profile-title">My Profile</h2>
              <p>Your personal information</p>
            </div>
            {!draft && (
              <button className="profile-edit-btn" type="button" onClick={() => {
                setProfileError("");
                setDraft(profile || { name: "", email: "", phone: "", department: "" });
              }}>
                Edit Profile
              </button>
            )}
          </div>

          {draft ? (
            <form onSubmit={saveProfile}>
              <div className="profile-grid profile-form">
                <label>Full Name
                  <input name="name" value={draft.name} required
                    onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
                </label>
                <label>Email Address
                  <input type="email" value={draft.email} readOnly />
                </label>
                <label>Mobile Number
                  <input name="phone" type="tel" inputMode="numeric" maxLength={10}
                    value={draft.phone} required
                    onChange={(e) => setDraft({ ...draft, phone: e.target.value })} />
                </label>
                <label>Department
                  <select name="department" value={draft.department} required
                    onChange={(e) => setDraft({ ...draft, department: e.target.value })}>
                    <option value="">Select Department</option>
                    {profile?.department && !DEPARTMENTS.includes(profile.department) && (
                      <option value={profile.department}>{profile.department}</option>
                    )}
                    {DEPARTMENTS.map((department) => (
                      <option key={department} value={department}>{department}</option>
                    ))}
                  </select>
                </label>
              </div>
              {profileError && <p className="error-message" role="alert">{profileError}</p>}
              <div className="profile-actions">
                <button className="primary-btn" type="submit">Save Changes</button>
                <button className="profile-edit-btn" type="button" onClick={() => {
                  setDraft(null);
                  setProfileError("");
                }}>Cancel</button>
              </div>
            </form>
          ) : (
            <dl className="profile-grid">
              <div><dt>Full Name</dt><dd>{profile?.name || "Not provided"}</dd></div>
              <div><dt>Email Address</dt><dd>{profile?.email || "Not provided"}</dd></div>
              <div><dt>Mobile Number</dt><dd>{profile?.phone || "Not provided"}</dd></div>
              <div><dt>Department</dt><dd>{profile?.department || "Not provided"}</dd></div>
            </dl>
          )}
        </section>

        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon blue">U</span>
            <div>
              <p>Total Users</p>
              <h2>{users.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon green">C</span>
            <div>
              <p>Companies</p>
              <h2>{totalCompanies}</h2>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon purple">L</span>
            <div>
              <p>Cities</p>
              <h2>{totalCities}</h2>
            </div>
          </div>
        </div>

        <section className="table-card">
          <div className="table-heading">
            <div>
              <h2>User Information</h2>
              <p>Manage and explore API user records.</p>
            </div>

            <span className="record-count">
              {filteredUsers.length} Records
            </span>
          </div>

          <div className="table-controls">
            <input
              type="search"
              placeholder="Search name, email or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="asc">Sort: A to Z</option>
              <option value="desc">Sort: Z to A</option>
            </select>
          </div>

          {loading && (
            <div className="table-status">
              <div className="spinner"></div>
              <p>Loading users from API...</p>
            </div>
          )}

          {error && (
            <div className="error-message">
              {error}
              <button onClick={() => window.location.reload()}>
                Retry
              </button>
            </div>
          )}

          {!loading && !error && (
            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Company</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id}>
                      <td>#{user.id}</td>
                      <td className="user-name">{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.phone}</td>
                      <td>{user.company.name}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredUsers.length === 0 && (
                <p className="empty-state">
                  No users found matching your search.
                </p>
              )}
            </div>
          )}
        </section>

        <p className="dashboard-note">
          Data provided by JSONPlaceholder REST API.
        </p>
      </main>
    </div>
  );
}

// App is default export ko protected /welcome dashboard route ke liye use karta hai.
export default Welcome;
