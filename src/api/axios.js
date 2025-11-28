import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const originalRequest = error.config;

    // ✅ Skip handling for login API
    if (originalRequest.url?.includes("/login")) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401) {
      // 🔹 Clear token
      localStorage.removeItem("access_token");

      // 🔹 Show session expired dialog
      alert("Your session has expired. Please log in again.");

      // 🔹 Redirect to login page
      window.location.href = "/login";

      // ⛔ Do NOT propagate this error
      return new Promise(() => {}); // keeps it pending forever
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;