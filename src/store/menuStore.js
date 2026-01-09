import { create } from "zustand";
import axios from "axios";

const useMenuStore = create((set) => ({
  //menu item is an array of objects
  menuItems: [],
  isLoading: false,
  fetchMenuItems: async () => {
    try {
      set({ isLoading: true });
      const response = await axios.get(
        import.meta.env.VITE_BACKEND_URI + "/api/products/list"
      );
      console.log("response.data:", response.data);
      set({ menuItems: response.data.products, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      console.error("An error occurred while fetching menu items:", error);
    }
  },
}));

export default useMenuStore;
