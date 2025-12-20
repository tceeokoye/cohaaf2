import Axios from "axios";
import store from "@/store";// your Redux store
import { tokenActions } from "@/store/slices/authSlice";

const axiosInstance = Axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
  maxBodyLength: Infinity,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// Attach token from Redux to requests
axiosInstance.interceptors.request.use((config) => {
  const state = store.getState();
  const token = state.token; // adjust if your slice is named differently
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

export default axiosInstance;
