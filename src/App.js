

// Ye main application component hai.
// React Router ki help se Login, User Details, Welcome aur Thank You pages connect hote hain.

// import React from "react";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// import Login from "./pages/login";
// import UserDetails from "./pages/UserDetails";
// import Welcome from "./pages/welcome";
// import ThankYou from "./pages/ThankYou";
// import ProtectedRoute from "./components/ProtectedRoute";
// import "./styles/App.css";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Login />} />

//         <Route
//           path="/user-details"
//           element={
//             <ProtectedRoute>
//               <UserDetails />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/welcome"
//           element={
//             <ProtectedRoute>
//               <Welcome />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/thank-you"
//           element={
//             <ProtectedRoute>
//               <ThankYou />
//             </ProtectedRoute>
//           }
//         />

//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;

/*
  App.js
  Hinglish: Ye application ka main routing component hai.
  React Router se Login, Signup, User Details,
  Welcome aur Thank You pages connect kiye gaye hain.
*/

import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/login";
import Signup from "./pages/Signup";
import UserDetails from "./pages/UserDetails";
import Welcome from "./pages/welcome";
import ThankYou from "./pages/ThankYou";

import ProtectedRoute from "./components/ProtectedRoute";

import { isAuthenticated } from "./services/auth";

import "./styles/App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public routes */}
        <Route
          path="/"
          element={
            <Navigate
              to={isAuthenticated() ? "/user-details" : "/login"}
              replace
            />
          }
        />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        {/* Protected routes - Login required */}
        <Route element={<ProtectedRoute />}>

          <Route
            path="/user-details"
            element={<UserDetails />}
          />

          <Route
            path="/welcome"
            element={<Welcome />}
          />

          <Route
            path="/thank-you"
            element={<ThankYou />}
          />

        </Route>

        {/* Unknown URL ko login par redirect karna */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;


//testing feature branch demo