// App ka central router: public aur login-required pages ko unke URLs se jodta hai.
// Neeche commented-out purana implementation sirf historical example hai, active routing nahi.
/*
 Ye application ka main routing component hai.
  React Router se Login, Signup, User Details,
  Welcome aur Thank You pages connect kiye gaye hain.
*/

// React JSX ke liye hai; router imports URL matching aur redirects handle karte hain.
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

// Ye page components apne routes par render hote hain; ProtectedRoute session check karta hai.
import Login from "./pages/login";
import Signup from "./pages/Signup";
import UserDetails from "./pages/UserDetails";
import Welcome from "./pages/welcome";
import ThankYou from "./pages/ThankYou";

import ProtectedRoute from "./components/ProtectedRoute";

// Root URL ka redirect session se decide hota hai; App.css shared buttons aur errors style karta hai.
import { isAuthenticated } from "./services/auth";

import "./styles/App.css";

// index.js App render karta hai. /login aur /signup public hain;
// /user-details, /welcome aur /thank-you ProtectedRoute ke andar hain.
// / session ke hisaab se details ya login par, aur unknown URLs / par redirect hote hain.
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

// index.js is default export ko poori application ke root component ki tarah use karta hai.
export default App;


//testing feature branch demo