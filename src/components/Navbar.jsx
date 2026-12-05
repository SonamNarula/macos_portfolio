import { useEffect, useRef, useState } from "react";
import { Moon, Search, SlidersHorizontal, Sparkles, Sun } from "lucide-react";
import useWindowStore from "../store/window.js";
import useUiStore from "../store/ui.js";

const WINDOW_LABELS = {
  finder: "Finder",
  safari: "Projects",
  ml: "ML Lab",
  sonamai: "SonamAI",
  resume: "Resume",
  terminal: "Skills",
  contact: "Contact",
  photos: "Photos",
  txtfile: "Document",
  imgfile: "Image",
};

const useMenus = () => {
  const windows = useWindowStore((state) => state.windows);
  const activeWindow = useWindowStore((state) => state.activeWindow);
  const { openWindow, closeWindow, minimizeWindow, maximizeWindow, focusWindow } = useWindowStore.getState();
  const { theme, toggleTheme, openSpotlight, toggleControl } = useUiStore.getState();
  const go = (key, data = null) => () => openWindow(key, data);
  const hasActive = Boolean(activeWindow);
  const openList = Object.entries(windows).filter(([, w]) => w?.isOpen);

  return {
    SonamOS: [
      { label: "About SonamOS", run: go("finder", { location: "about" }) },
      { label: "Search…", hint: "⌘K", run: openSpotlight },
      { separator: true },
      { label: theme === "dark" ? "Switch to Light Appearance" : "Switch to Dark Appearance", run: toggleTheme },
      { label: "Control Center…", run: toggleControl },
      { separator: true },
      { label: "Open Resume", run: go("resume") },
      { label: "Contact Sonam", run: go("contact") },
    ],
    Go: [
      { label: "Finder", run: go("finder") },
      { label: "Projects", run: go("safari") },
      { label: "ML Lab", run: go("ml") },
      { label: "Skills", run: go("terminal") },
      { label: "Experience", run: go("finder", { location: "experience" }) },
      { label: "Photos", run: go("photos") },
      { separator: true },
      { label: "Ask SonamAI", run: go("sonamai") },
    ],
    Window: [
      { label: "Minimize", hint: "⌥M", disabled: !hasActive, run: () => minimizeWindow(activeWindow) },
      { label: "Zoom", hint: "⌥F", disabled: !hasActive, run: () => maximizeWindow(activeWindow) },
      { label: "Close", hint: "⌥W", disabled: !hasActive, run: () => closeWindow(activeWindow) },
      ...(openList.length
        ? [
            { separator: true },
            ...openList.map(([key, w]) => ({
              label: `${w.isMinimized ? "◦ " : key === activeWindow ? "✓ " : "  "}${WINDOW_LABELS[key] || key}`,
              run: () => focusWindow(key),
            })),
          ]
        : []),
    ],
  };
};

const Navbar = () => {
  const [now, setNow] = useState(() => new Date());
  const menu = useUiStore((state) => state.menu);
  const setMenu = useUiStore((state) => state.setMenu);
  const theme = useUiStore((state) => state.theme);
  const toggleTheme = useUiStore((state) => state.toggleTheme);
  const openSpotlight = useUiStore((state) => state.openSpotlight);
  const toggleControl = useUiStore((state) => state.toggleControl);
  const controlOpen = useUiStore((state) => state.controlOpen);
  const openWindow = useWindowStore((state) => state.openWindow);
  const barRef = useRef(null);
  const menus = useMenus();
  const names = Object.keys(menus);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  // Close an open menu when the pointer goes elsewhere.
  useEffect(() => {
    if (!menu) return;
    const onDown = (event) => {
      if (!barRef.current?.contains(event.target)) setMenu(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [menu, setMenu]);

  const onMenuKey = (event, name) => {
    const items = [...event.currentTarget.querySelectorAll("[role=menuitem]:not(:disabled)")];
    const index = items.indexOf(document.activeElement);
    if (event.key === "ArrowDown") items[(index + 1) % items.length]?.focus();
    else if (event.key === "ArrowUp") items[(index - 1 + items.length) % items.length]?.focus();
    else if (event.key === "ArrowRight") setMenu(names[(names.indexOf(name) + 1) % names.length]);
    else if (event.key === "ArrowLeft") setMenu(names[(names.indexOf(name) - 1 + names.length) % names.length]);
    else if (event.key === "Escape") setMenu(null);
    else return;
    event.preventDefault();
  };

  const date = now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  const time = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

  return (
    <header
      ref={barRef}
      className="menubar fixed left-0 top-0 z-[6000] flex h-9 w-full items-center justify-between px-2 text-[13px] sm:px-3"
    >
      <nav aria-label="SonamOS menu bar" className="flex min-w-0 items-center gap-0.5">
        {names.map((name, i) => (
          <div key={name} className="relative">
            <button
              type="button"
              className={`menubar-btn ${i === 0 ? "font-bold" : "font-medium"} ${name === "Window" ? "hidden sm:block" : ""}`}
              aria-haspopup="menu"
              aria-expanded={menu === name}
              onClick={() => setMenu(menu === name ? null : name)}
              onMouseEnter={() => menu && setMenu(name)}
            >
              {name === "SonamOS" ? " SonamOS" : name}
            </button>
            {menu === name && (
              <div
                role="menu"
                aria-label={name}
                onKeyDown={(event) => onMenuKey(event, name)}
                ref={(node) => node?.querySelector("[role=menuitem]:not(:disabled)")?.focus({ preventScroll: true })}
                className="glass absolute left-0 top-8 min-w-[230px] rounded-xl p-1.5"
              >
                {menus[name].map((item, index) =>
                  item.separator ? (
                    <div key={index} role="separator" className="my-1 h-px bg-[var(--glass-border)]" />
                  ) : (
                    <button
                      key={item.label}
                      type="button"
                      role="menuitem"
                      disabled={item.disabled}
                      className="menu-item"
                      onClick={() => {
                        setMenu(null);
                        item.run();
                      }}
                    >
                      <span className="whitespace-pre">{item.label}</span>
                      {item.hint && <kbd>{item.hint}</kbd>}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        ))}
        <button type="button" className="menubar-btn hidden font-medium md:block" onClick={() => openWindow("safari")}>
          Projects
        </button>
        <button type="button" className="menubar-btn hidden font-medium md:block" onClick={() => openWindow("ml")}>
          ML Lab
        </button>
        <button type="button" className="menubar-btn hidden font-medium lg:block" onClick={() => openWindow("resume")}>
          Resume
        </button>
      </nav>

      <div className="flex shrink-0 items-center gap-0.5">
        <button type="button" className="menubar-btn flex items-center gap-1.5" onClick={() => openWindow("sonamai")} aria-label="Open SonamAI">
          <Sparkles size={14} />
          <span className="hidden sm:inline">SonamAI</span>
        </button>
        <button
          type="button"
          className="menubar-btn"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light appearance" : "Switch to dark appearance"}
        >
          {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
        </button>
        <button type="button" className="menubar-btn" onClick={openSpotlight} aria-label="Search with Spotlight (Command K)">
          <Search size={14} />
        </button>
        <button
          type="button"
          className="menubar-btn"
          onClick={toggleControl}
          aria-expanded={controlOpen}
          aria-label="Open Control Center"
        >
          <SlidersHorizontal size={14} />
        </button>
        <span className="ml-1 hidden px-1 md:block">{date}</span>
        <span className="px-1 font-medium tabular-nums">{time}</span>
      </div>
    </header>
  );
};

export default Navbar;
