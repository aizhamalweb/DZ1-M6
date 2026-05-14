import { create } from "zustand";

export const useFilterStore = create((set) => ({
    search: "",
    category: "",
    price: "",

    setSearch: (value) => set({ search: value }),

    setCategory: (value) => set({ category: value }),

    setPrice: (value) => set({ price: value }),

    resetFilters: () => set({
        search: "",
        category: "",
        price: "" }),
}));