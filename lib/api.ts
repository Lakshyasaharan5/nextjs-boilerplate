import axios, {
  InternalAxiosRequestConfig,
  AxiosResponse,
  AxiosError,
} from "axios";
import { supabase } from "./supabase";

// Create axios instance with base URL
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true
});

// Add request interceptor to include Supabase token in requests
api.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    try {
      // Get current session from Supabase
      const { data } = await supabase.auth.getSession();

      // If session exists and has access token, add it to request headers
      if (data?.session?.access_token) {
        config.headers.Authorization = `Bearer ${data.session.access_token}`;
      }

      return config;
    } catch (error) {
      console.error("Error adding auth token to request:", error);
      return config;
    }
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  },
);

// Response interceptor for handling common errors
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    // Handle specific error cases
    if (error.response) {
      // Server responded with error status
      const { status } = error.response;

      if (status === 401) {
        // Unauthorized - could redirect to login or refresh token
        console.error("Authentication error: Please log in again");
      } else if (status === 403) {
        // Forbidden
        console.error("You do not have permission to access this resource");
      } else if (status === 500) {
        // Server error
        console.error("Server error occurred. Please try again later");
      }
    } else if (error.request) {
      // Request made but no response received
      console.error("No response received from server");
    } else {
      // Error setting up request
      console.error("Error setting up request:", error.message);
    }

    return Promise.reject(error);
  },
);

export default api;
