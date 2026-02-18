import axios from "axios";

export const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});
// Attach token automatically (if you later use Laravel/Sanctum or JWT)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error),
);

// Handle errors in one place

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Normalize error shape for UI
    const normalized = {
      status: error?.response?.status ?? null,
      message:
        error?.response?.data?.message ||
        error?.message ||
        "something went wrong",
      data: error?.response?.data ?? null,
      isNetworkError: !error?.response,
    };
    return Promise.reject(normalized);
  },
);
