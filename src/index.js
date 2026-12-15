// Application entry point: public/index.html ke root div mein App render karta hai.

// Ye file React application ka entry point hai.
// Yahan hum App component ko browser ke root element mein render karte hain.

// React JSX aur StrictMode deta hai; ReactDOM browser root banata hai.
// App routes laata hai aur index.css poori app ke global styles lagata hai.
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/index.css";

// HTML ke root element ko React tree se connect karte hain.
const root = ReactDOM.createRoot(document.getElementById("root"));

// StrictMode development mein potential problems detect karne mein madad karta hai.
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

