import { useSyncExternalStore } from "react";

const QUERY = "(max-width: 640px)";
const subscribe = (callback) => {
  const list = window.matchMedia(QUERY);
  list.addEventListener("change", callback);
  return () => list.removeEventListener("change", callback);
};

// True on phone-sized viewports, where windows become full-screen sheets.
export default function useMobile() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
}
