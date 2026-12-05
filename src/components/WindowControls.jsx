import { Minus, Plus, X } from "lucide-react";
import useWindowStore from "../store/window";
import useMobile from "../lib/useMobile";

const Light = ({ color, label, onClick, children, active }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className="group flex h-3.5 w-3.5 items-center justify-center rounded-full border border-black/10 transition-colors focus-visible:outline-offset-4"
    style={{ background: active ? color : "var(--panel-line)" }}
  >
    {children}
  </button>
);

const WindowControls = ({ target }) => {
  const closeWindow = useWindowStore((state) => state.closeWindow);
  const minimizeWindow = useWindowStore((state) => state.minimizeWindow);
  const maximizeWindow = useWindowStore((state) => state.maximizeWindow);
  const isActive = useWindowStore((state) => state.activeWindow === target);
  const isMaximized = useWindowStore((state) => state.windows[target]?.isMaximized);
  const mobile = useMobile();
  // Lights stay coloured while the pointer is over them, as on macOS.
  const icon = "text-black/70 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100";

  return (
    <div className="flex items-center gap-2" role="group" aria-label="Window controls">
      <Light color="#ff5f57" label="Close window" onClick={() => closeWindow(target)} active={isActive}>
        <X size={9} strokeWidth={3} className={icon} />
      </Light>
      <Light color="#febc2e" label="Minimize window to Dock" onClick={() => minimizeWindow(target)} active={isActive}>
        <Minus size={9} strokeWidth={3} className={icon} />
      </Light>
      {!mobile && (
        <Light color="#28c840" label={isMaximized ? "Restore window size" : "Maximize window"} onClick={() => maximizeWindow(target)} active={isActive}>
          <Plus size={9} strokeWidth={3} className={icon} />
        </Light>
      )}
    </div>
  );
};

export default WindowControls;
