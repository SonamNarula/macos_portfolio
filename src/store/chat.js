import { create } from "zustand";

let counter = 0;
const nextId = () => `m${Date.now().toString(36)}${counter++}`;

// Conversation lives in memory for the current visit only.
const useChatStore = create((set) => ({
  messages: [],
  status: "idle", // idle | sending | streaming | error
  error: null,

  addMessage: (message) => {
    const entry = { id: nextId(), sources: [], ...message };
    set((state) => ({ messages: [...state.messages, entry] }));
    return entry.id;
  },
  patchMessage: (id, patch) =>
    set((state) => ({
      messages: state.messages.map((m) => (m.id === id ? { ...m, ...(typeof patch === "function" ? patch(m) : patch) } : m)),
    })),
  removeMessage: (id) => set((state) => ({ messages: state.messages.filter((m) => m.id !== id) })),
  setStatus: (status, error = null) => set({ status, error }),
  clear: () => set({ messages: [], status: "idle", error: null }),
}));

export default useChatStore;
