import axios from "axios";
import { create } from "zustand";

const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isLoading: false,
  login: async (email, password) => {
    try {
      set({ isLoading: true });
      const response = await axios.post(
        import.meta.env.VITE_BACKEND_URI + "/api/users/login",
        {
          email,
          password,
        }
      );
      const { user, token } = response.data;
      set({ user, token, isLoading: false });
      localStorage.setItem("token", token);
      return { success: true };
    } catch (error) {
      set({ isLoading: false });
      console.error("An error occurred during login:", error);
      console.log("Error details:", error.response?.data || error.message);
      return {
        success: false,
        message: error.response?.data?.message || error.message,
      };
    }
  },
  register: async (name, email, phone, password) => {
    try {
      set({ isLoading: true });
      await axios.post(import.meta.env.VITE_BACKEND_URI + "/api/users/reg", {
        name,
        email,
        phone,
        password,
      });
      set({ isLoading: false });
      return { success: true };
    } catch (error) {
      set({ isLoading: false });
      console.error("An error occurred during registration:", error);
      console.log("Error details:", error.response?.data || error.message);
      return {
        success: false,
        message: error.response?.data?.message || error.message,
      };
    }
  },
}));

export default useAuthStore;
