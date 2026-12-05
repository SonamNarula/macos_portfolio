import { useRef } from "react";
import { dockApps } from "../constants";
import { Tooltip } from "react-tooltip";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import useWindowStore from "../store/window";
import useUiStore from "../store/ui";

const Dock = () => {
  const dockRef = useRef(null);

  const windows = useWindowStore((state) => state.windows);
  const openWindow = useWindowStore((state) => state.openWindow);
  const focusWindow = useWindowStore((state) => state.focusWindow);
  const minimizeWindow = useWindowStore((state) => state.minimizeWindow);
  const activeWindow = useWindowStore((state) => state.activeWindow);
  const reduceMotion = useUiStore((state) => state.reduceMotion);

  useGSAP(
    () => {
      const dock = dockRef.current;
      if (!dock || reduceMotion) return;
      const icons = dock.querySelectorAll(".dock-icon");

      const handleMouseMove = (event) => {
        if (event.pointerType === "touch") return;
        const { left } = dock.getBoundingClientRect();
        const mouseX = event.clientX - left;
        icons.forEach((icon) => {
          const { left: iconLeft, width } = icon.getBoundingClientRect();
          const distance = Math.abs(mouseX - (iconLeft - left + width / 2));
          const intensity = Math.exp(-(distance ** 2) / 5200);
          gsap.to(icon, { scale: 1 + 0.45 * intensity, y: -18 * intensity, duration: 0.22, ease: "power2.out", overwrite: "auto" });
        });
      };
      const resetIcons = () =>
        icons.forEach((icon) => gsap.to(icon, { scale: 1, y: 0, duration: 0.45, ease: "elastic.out(1, 0.6)", overwrite: "auto" }));

      dock.addEventListener("pointermove", handleMouseMove);
      dock.addEventListener("pointerleave", resetIcons);
      return () => {
        dock.removeEventListener("pointermove", handleMouseMove);
        dock.removeEventListener("pointerleave", resetIcons);
      };
    },
    { dependencies: [reduceMotion], scope: dockRef }
  );

  const handleAppClick = (app) => {
    const state = windows[app.id];
    if (state?.isOpen && !state.isMinimized) {
      if (activeWindow === app.id) minimizeWindow(app.id);
      else focusWindow(app.id);
    } else {
      openWindow(app.id);
    }
  };

  const iconSrc = (app) => app.icon;
  const onIconError = (event, app) => {
    // Use the SVG fallback if a PNG has not been added to /public/icons yet.
    if (app.fallback && !event.currentTarget.dataset.failed) {
      event.currentTarget.dataset.failed = "1";
      event.currentTarget.src = app.fallback;
      // The white GitHub mark needs a dark tile to stay visible on a light Dock.
      if (app.id === "github") event.currentTarget.classList.add("icon-tile-dark");
    }
  };

  return (
    <section id="dock" aria-label="Dock">
      <div ref={dockRef} className="dock-container">
        {dockApps.map((app) => {
          if (app.separator) return <div key={app.id} className="dock-sep" role="separator" aria-orientation="vertical" />;
          const state = windows[app.id];
          const isOpen = state?.isOpen;
          const label = app.href ? `${app.name} (opens in a new tab)` : state?.isMinimized ? `Restore ${app.name}` : `Open ${app.name}`;
          const image = (
            <img
              src={iconSrc(app)}
              alt=""
              draggable="false"
              onError={(event) => onIconError(event, app)}
              className="h-full w-full object-contain"
            />
          );
          return (
            <div key={app.id} className="dock-slot">
              {app.href ? (
                <a
                  className="dock-icon"
                  href={app.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  data-tooltip-id="dock-tooltip"
                  data-tooltip-content={app.name}
                >
                  {image}
                </a>
              ) : (
                <button
                  type="button"
                  className="dock-icon"
                  aria-label={label}
                  data-tooltip-id="dock-tooltip"
                  data-tooltip-content={state?.isMinimized ? `${app.name} (minimized)` : app.name}
                  onClick={() => handleAppClick(app)}
                >
                  {image}
                </button>
              )}
              {isOpen && <span className={`dock-dot ${state.isMinimized ? "minimized" : ""}`} />}
            </div>
          );
        })}
        <Tooltip id="dock-tooltip" place="top" className="tooltip" offset={18} />
      </div>
    </section>
  );
};

export default Dock;
