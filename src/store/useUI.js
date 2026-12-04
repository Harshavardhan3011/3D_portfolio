import { create } from "zustand";

export const useUI = create((set) => ({
  introDone: false,
  scrollReady: false,
  active: "hero",
  setIntroDone: () => set({ introDone: true }),
  setScrollReady: () => set({ scrollReady: true }),
  setActive: (active) => set({ active }),
}));
