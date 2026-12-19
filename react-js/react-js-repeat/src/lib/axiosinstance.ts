import axios from "axios";

export const api = axios.create({
  baseURL: "https://shoes-api.andrea.web.id",
  timeout: 5000,
});