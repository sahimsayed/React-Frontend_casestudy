// Ye Welcome page hai.
// useEffect page load hone par API call karta hai.
// Axios se JSONPlaceholder users fetch hote hain.
// Data table mein display hota hai aur loading/error handle hota hai.

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { getUsers } from "../services/api";

// function Welcome() {
//   const navigate = useNavigate();

//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const userDetails = JSON.parse(
//     localStorage.getItem("userDetails") || "{}"
//   );

//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const data = await getUsers();
//         setUsers(data);
//       } catch (err) {
//         setError("Unable to fetch users. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUsers();
//   }, []);

//   return (
//     <div className="welcome-container">
//       <div className="welcome-header">
//         <div>
//           <h1>Welcome, {userDetails.name || "User"}!</h1>
//           <p>Here are the users fetched from the API.</p>
//         </div>
//       </div>

//       <div className="table-card">
//         <h2>User Information</h2>

//         {loading && <p>Loading users...</p>}

//         {error && <p className="error">{error}</p>}

//         {!loading && !error && (
//           <div className="table-wrapper">
//             <table>
//               <thead>
//                 <tr>
//                   <th>ID</th>
//                   <th>Name</th>
//                   <th>Email</th>
//                   <th>Phone</th>
//                   <th>Company</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {users.map((user) => (
//                   <tr key={user.id}>
//                     <td>{user.id}</td>
//                     <td>{user.name}</td>
//                     <td>{user.email}</td>
//                     <td>{user.phone}</td>
//                     <td>{user.company.name}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}

//         <button
//           className="continue-button"
//           onClick={() => navigate("/thank-you")}
//         >
//           Continue
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Welcome;


/*
   Main dashboard component.
  Axios se JSONPlaceholder users fetch karta hai.
  Search, sorting aur user information table display karta hai.
*/

import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { fetchUsers } from "../services/api";
import "../styles/Dashboard.css";

function Welcome() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  // Component load hone par API call karna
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
  const totalCompanies = new Set(
    users.map((user) => user.company.name)
  ).size;

  const totalCities = new Set(
    users.map((user) => user.address.city)
  ).size;

  return (
    <div className="dashboard-page">
      <Navbar />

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

export default Welcome;
