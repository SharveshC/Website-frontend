import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",  // Local backend server
});

export default api;
