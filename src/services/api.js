// Dashboard ki API service: JSONPlaceholder se user records fetch karke Welcome ko deti hai.
// Neeche commented-out purana Axios example active implementation nahi hai.
// Ye file API communication handle karti hai.
// Axios ka use karke JSONPlaceholder se users ka data fetch hota hai.
// Real backend aane par baseURL aur endpoints update kar sakte hain.


//axios ka use karke API se data fetch karne ke liye ye file hai. JSONPlaceholder se users ka data retrieve hota hai. Real backend aane par baseURL aur endpoints update kiye ja sakte hain.
// Axios HTTP request aur shared base URL configure karne ke kaam aata hai.
import axios from "axios";

// API ka base URL define kar rahe hain
const API = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com"
});

// Jab tak request pending hai, ek hi promise share hota hai; ye permanent data cache nahi hai.
let usersRequest = null;

// API se users retrieve karna
// Welcome fetchUsers use karta hai: /users response ka data milta hai, error log hokar aage jata hai.
// finally pending promise clear karta hai taaki baad mein nayi request ho sake.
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