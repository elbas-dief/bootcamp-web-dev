import axios from "axios";

let axiosInstance = axios.create({
  baseURL: "http://127.0.0.1:8000/api/", // http://localhost:8000/api/ juga bisa
  timeout: 1000,
});

export default axiosInstance;