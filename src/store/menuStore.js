import { create } from "zustand";
import axios from "axios";

const useMenuStore = create((set) => ({
  menuItems: [],
  isLoading: false,
  fetchMenuItems: async () => {
    try {
      set({ isLoading: true });
      const response = await axios.get(
        import.meta.env.VITE_BACKEND_URI + "/api/menu/items"
      );
      set({ menuItems: response.data, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      console.error("An error occurred while fetching menu items:", error);
    }
  },
}));

export default useMenuStore;
