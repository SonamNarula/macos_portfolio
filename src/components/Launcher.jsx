import { Sparkles } from "lucide-react";
import useWindowStore from "../store/window.js";
import useMobile from "../lib/useMobile.js";

// Floating shortcut to SonamAI, hidden while the assistant is on screen.
const Launcher = () => {
  const visible = useWindowStore((state) => state.windows.sonamai?.isOpen && !state.windows.sonamai?.isMinimized);
  const openWindow = useWindowStore((state) => state.openWindow);
  const anyOpen = useWindowStore((state) => Object.values(state.windows).some((w) => w?.isOpen && !w.isMinimized));
  const mobile = useMobile();
  if (visible || (mobile && anyOpen)) return null;
  return (
    <button
      type="button"
      onClick={() => openWindow("sonamai")}
      aria-label="Ask SonamAI"
      className="launcher fixed bottom-[92px] right-3 z-[4000] flex items-center gap-2 rounded-full px-3.5 py-2.5 text-sm font-semibold text-white shadow-xl sm:bottom-6 sm:right-6 sm:px-4"
    >
      <Sparkles size={16} />
      <span className="hidden sm:inline">Ask SonamAI</span>
    </button>
  );
};

export default Launcher;
