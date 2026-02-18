import axios from "axios";
export const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,
  (err) => {
    const normalized = {
      status: err?.response?.status ?? null,
      message:
        err?.response?.data?.message || err?.message || "something wrong brroo",
      data: err?.response?.data ?? null,
      isNetworkError: !err?.response,
    };
    return Promise.reject(normalized);
  },
);
