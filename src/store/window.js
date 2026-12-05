import { create } from "zustand";

// Picks the frontmost window that is still visible.
const frontmost = (windows) => {
  let best = null;
  Object.entries(windows).forEach(([key, win]) => {
    if (win?.isOpen && !win.isMinimized && (!best || win.zIndex > windows[best].zIndex)) best = key;
  });
  return best;
};

const useWindowStore = create((set) => ({
  windows: {},
  // Last known position and size per window, so reopening restores the layout.
  geometry: {},
  activeWindow: null,
  highestZIndex: 100,

  openWindow: (windowKey, data = null) =>
    set((state) => {
      const nextZIndex = state.highestZIndex + 1;
      const previous = state.windows[windowKey];
      return {
        windows: {
          ...state.windows,
          [windowKey]: {
            ...previous,
            isOpen: true,
            isMinimized: false,
            isMaximized: previous?.isOpen ? previous.isMaximized ?? false : false,
            zIndex: nextZIndex,
            data: data ?? previous?.data ?? null,
          },
        },
        activeWindow: windowKey,
        highestZIndex: nextZIndex,
      };
    }),

  // Closing keeps the window's data and remembered geometry.
  closeWindow: (windowKey) =>
    set((state) => {
      const windows = {
        ...state.windows,
        [windowKey]: { ...state.windows[windowKey], isOpen: false, isMinimized: false, isMaximized: false },
      };
      return { windows, activeWindow: frontmost(windows) };
    }),

  minimizeWindow: (windowKey) =>
    set((state) => {
      const windows = {
        ...state.windows,
        [windowKey]: { ...state.windows[windowKey], isMinimized: true },
      };
      return { windows, activeWindow: frontmost(windows) };
    }),

  maximizeWindow: (windowKey) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [windowKey]: { ...state.windows[windowKey], isMaximized: !state.windows[windowKey]?.isMaximized },
      },
    })),

  focusWindow: (windowKey) =>
    set((state) => {
      if (state.activeWindow === windowKey && !state.windows[windowKey]?.isMinimized) return state;
      const nextZIndex = state.highestZIndex + 1;
      return {
        windows: {
          ...state.windows,
          [windowKey]: { ...state.windows[windowKey], isMinimized: false, zIndex: nextZIndex },
        },
        activeWindow: windowKey,
        highestZIndex: nextZIndex,
      };
    }),

  saveGeometry: (windowKey, rect) =>
    set((state) => ({ geometry: { ...state.geometry, [windowKey]: rect } })),
}));

export default useWindowStore;
