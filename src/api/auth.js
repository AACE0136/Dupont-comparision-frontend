import axios from "../api/axios";

export const login = (email, password) =>
  axios.post("/auth/login", { username: email, password: password });

export const logout = (token) =>
  axios.get("/auth/logout");

export const get_current_user = () => axios.get("/auth/user"); 