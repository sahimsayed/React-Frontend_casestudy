// Ye file API communication handle karti hai.
// Axios ka use karke JSONPlaceholder se users ka data fetch hota hai.
// Real backend aane par baseURL aur endpoints update kar sakte hain.

// import axios from "axios";

// const api = axios.create({
//   baseURL: "https://jsonplaceholder.typicode.com",
//   timeout: 10000,
// });

// export const getUsers = async () => {
//   const response = await api.get("/users");
//   return response.data;
// };

// export default api;


import axios from "axios";

// API ka base URL define kar rahe hain
const API = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com"
});

let usersRequest = null;

// API se users retrieve karna
export const fetchUsers = () => {
  if (usersRequest) {
    return usersRequest;
  }

  usersRequest = API.get("/users")
    .then((response) => response.data)
    .catch((error) => {
      console.error("API Fetch Error:", error);
      throw error;
    })
    .finally(() => {
      usersRequest = null;
    });

  return usersRequest;
};





//api ka data yaha se liyaAPI endpoint: https://jsonplaceholder.typicode.com/users