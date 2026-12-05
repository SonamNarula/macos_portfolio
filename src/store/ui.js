import { create } from "zustand";

const read = (key, fallback) => {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage unavailable: preference lasts for this visit only */
  }
};
const media = (query) =>
  typeof window !== "undefined" && window.matchMedia ? window.matchMedia(query).matches : false;

const useUiStore = create((set) => ({
  theme: read("sonamos-theme", media("(prefers-color-scheme: light)") ? "light" : "dark"),
  wallpaper: read("sonamos-wallpaper", "aurora"),
  reduceMotion: read("sonamos-motion", "") === "reduce" || media("(prefers-reduced-motion: reduce)"),
  spotlightOpen: false,
  controlOpen: false,
  menu: null,
  pendingPrompt: null,

  setTheme: (theme) => {
    write("sonamos-theme", theme);
    set({ theme });
  },
  toggleTheme: () =>
    set((state) => {
      const theme = state.theme === "dark" ? "light" : "dark";
      write("sonamos-theme", theme);
      return { theme };
    }),
  setWallpaper: (wallpaper) => {
    write("sonamos-wallpaper", wallpaper);
    set({ wallpaper });
  },
  setReduceMotion: (reduceMotion) => {
    write("sonamos-motion", reduceMotion ? "reduce" : "full");
    set({ reduceMotion });
  },
  openSpotlight: () => set({ spotlightOpen: true, controlOpen: false, menu: null }),
  closeSpotlight: () => set({ spotlightOpen: false }),
  toggleControl: () => set((state) => ({ controlOpen: !state.controlOpen, menu: null, spotlightOpen: false })),
  closeControl: () => set({ controlOpen: false }),
  setMenu: (menu) => set({ menu, controlOpen: false }),
  askSonamAI: (prompt) => set({ pendingPrompt: prompt }),
  clearPendingPrompt: () => set({ pendingPrompt: null }),
}));

export default useUiStore;
