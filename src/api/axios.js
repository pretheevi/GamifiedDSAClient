import axios from "axios";

const API = axios.create({
  baseURL: "https://gamifieddsaserver.onrender.com",
  headers: {
    "Content-Type": "application/json",
  },
});


API.interceptors.response.use(
  (response) => {
    const token = response.data?.token;
    if(token) {
      localStorage.setItem("token", token);
    }
    return response;
  },
  (error) => Promise.reject(error)
);

export default API;