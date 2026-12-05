import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import useWindowStore from "../store/window.js";
import useUiStore from "../store/ui.js";
import useMobile from "../lib/useMobile.js";

const WINDOW_SIZES = {
  finder: { width: 900, height: 650 },
  safari: { width: 1080, height: 760 },
  photos: { width: 880, height: 660 },
  contact: { width: 650, height: 620 },
  terminal: { width: 720, height: 560 },
  resume: { width: 900, height: 760 },
  txtfile: { width: 880, height: 760 },
  imgfile: { width: 780, height: 650 },
  ml: { width: 1020, height: 780 },
  sonamai: { width: 600, height: 740 },
};

const MENUBAR = 36;
const DOCK_SPACE = 104;

// Resize only from the four small corners. Full-height edge handles
// overlap scrollbars and make ordinary scrolling feel like resizing.
const RESIZE_HANDLES = [
  ["nw", "left-0 top-0 h-3 w-3 cursor-nwse-resize"],
  ["ne", "right-0 top-0 h-3 w-3 cursor-nesw-resize"],
  ["sw", "left-0 bottom-0 h-3 w-3 cursor-nesw-resize"],
  ["se", "right-0 bottom-0 h-3 w-3 cursor-nwse-resize"],
];

const WindowWrapper = (Component, windowKey) => {
  const WrappedComponent = (props) => {
    const wrapperRef = useRef(null);
    const [position, setPosition] = useState(null);
    const mobile = useMobile();

    const windowState = useWindowStore((state) => state.windows[windowKey]);
    const saved = useWindowStore((state) => state.geometry[windowKey]);
    const focusWindow = useWindowStore((state) => state.focusWindow);
    const maximizeWindow = useWindowStore((state) => state.maximizeWindow);
    const saveGeometry = useWindowStore((state) => state.saveGeometry);

    const isOpen = windowState?.isOpen ?? false;
    const isMinimized = windowState?.isMinimized ?? false;
    const isMaximized = (windowState?.isMaximized ?? false) && !mobile;
    const zIndex = windowState?.zIndex ?? 10;
    const visible = isOpen && !isMinimized;

    const defaults = WINDOW_SIZES[windowKey] || { width: 800, height: 620 };
    const minWidth = windowKey === "finder" ? 520 : 360;
    const minHeight = windowKey === "finder" ? 360 : 280;
    const width = saved ? `${saved.width}px` : `min(${defaults.width}px, calc(100vw - 20px))`;
    const height = saved ? `${saved.height}px` : `min(${defaults.height}px, calc(100dvh - ${DOCK_SPACE + 14}px))`;

    const remember = () => {
      const element = wrapperRef.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      saveGeometry(windowKey, { left: rect.left, top: rect.top, width: rect.width, height: rect.height });
    };

    // First placement: centre the window unless a saved position exists.
    useLayoutEffect(() => {
      const element = wrapperRef.current;
      if (!element || !visible || position || saved || mobile) return;
      const rect = element.getBoundingClientRect();
      setPosition({
        x: Math.max(8, (window.innerWidth - rect.width) / 2),
        y: Math.max(MENUBAR + 8, (window.innerHeight - rect.height) / 2 - 20),
      });
    }, [visible, position, saved, mobile]);

    // Entrance animation on the window's contents (not the positioned wrapper).
    useLayoutEffect(() => {
      const element = wrapperRef.current;
      if (!element || !visible || useUiStore.getState().reduceMotion) return;
      const inner = element.firstElementChild;
      const tween = gsap.fromTo(
        inner,
        { opacity: 0, scale: 0.95, y: 10 },
        { opacity: 1, scale: 1, y: 0, duration: 0.24, ease: "power3.out", clearProps: "opacity,transform" }
      );
      return () => tween.kill();
    }, [visible]);

    useLayoutEffect(() => {
      const element = wrapperRef.current;
      if (!element || mobile) return;

      let drag = null;

      const onPointerDown = (event) => {
        const header = event.target.closest("#window-header");
        if (!header || isMaximized || event.button !== 0) return;
        if (event.target.closest("button, a, input, select, textarea, [data-no-drag]")) return;

        const rect = element.getBoundingClientRect();
        drag = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, left: rect.left, top: rect.top };
        element.style.left = `${rect.left}px`;
        element.style.top = `${rect.top}px`;
        element.style.transform = "none";
        focusWindow?.(windowKey);
        event.preventDefault();
      };

      const onPointerMove = (event) => {
        if (!drag || event.pointerId !== drag.pointerId) return;
        const rect = element.getBoundingClientRect();
        const left = Math.max(-rect.width + 140, Math.min(window.innerWidth - 140, drag.left + event.clientX - drag.startX));
        const top = Math.max(MENUBAR, Math.min(window.innerHeight - 80, drag.top + event.clientY - drag.startY));
        element.style.left = `${left}px`;
        element.style.top = `${top}px`;
      };

      const onPointerUp = (event) => {
        if (drag && event.pointerId === drag.pointerId) {
          drag = null;
          remember();
        }
      };

      const onDoubleClick = (event) => {
        if (!event.target.closest("#window-header") || event.target.closest("button, a, input")) return;
        maximizeWindow(windowKey);
      };

      element.addEventListener("pointerdown", onPointerDown);
      element.addEventListener("dblclick", onDoubleClick);
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("pointercancel", onPointerUp);
      return () => {
        element.removeEventListener("pointerdown", onPointerDown);
        element.removeEventListener("dblclick", onDoubleClick);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", onPointerUp);
      };
      // remember() only closes over stable store actions and the ref.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [focusWindow, maximizeWindow, isMaximized, visible, mobile]);

    const beginResize = (event, direction) => {
      event.preventDefault();
      event.stopPropagation();
      if (isMaximized || mobile) return;

      const element = wrapperRef.current;
      if (!element) return;

      const start = element.getBoundingClientRect();
      const startX = event.clientX;
      const startY = event.clientY;
      const minW = Math.min(minWidth, window.innerWidth - 20);
      const minH = Math.min(minHeight, window.innerHeight - DOCK_SPACE);
      const maxW = window.innerWidth - 20;
      const maxH = window.innerHeight - MENUBAR - 16;

      const onMove = (moveEvent) => {
        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;
        let nextWidth = start.width;
        let nextHeight = start.height;
        if (direction.includes("e")) nextWidth = start.width + dx;
        if (direction.includes("w")) nextWidth = start.width - dx;
        if (direction.includes("s")) nextHeight = start.height + dy;
        if (direction.includes("n")) nextHeight = start.height - dy;
        nextWidth = Math.max(minW, Math.min(maxW, nextWidth));
        nextHeight = Math.max(minH, Math.min(maxH, nextHeight));
        const nextLeft = direction.includes("w") ? start.right - nextWidth : start.left;
        const nextTop = direction.includes("n") ? start.bottom - nextHeight : start.top;
        element.style.width = `${nextWidth}px`;
        element.style.height = `${nextHeight}px`;
        element.style.left = `${Math.max(0, Math.min(nextLeft, window.innerWidth - nextWidth))}px`;
        element.style.top = `${Math.max(MENUBAR, Math.min(nextTop, window.innerHeight - nextHeight))}px`;
        element.style.transform = "none";
      };

      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        remember();
      };

      focusWindow?.(windowKey);
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    };

    if (!visible) return null;

    const placed = saved ? { x: saved.left, y: saved.top } : position;
    const layout = mobile
      ? { left: 0, top: MENUBAR, width: "100%", height: `calc(100dvh - ${MENUBAR + 78}px)`, transform: "none", minWidth: 0, minHeight: 0, maxWidth: "100%", maxHeight: "none" }
      : isMaximized
        ? { left: 8, top: MENUBAR + 6, width: "calc(100vw - 16px)", height: `calc(100dvh - ${MENUBAR + DOCK_SPACE}px)`, transform: "none", minWidth: 0, minHeight: 0, maxWidth: "none", maxHeight: "none" }
        : {
            width,
            height,
            minWidth: `min(${minWidth}px, calc(100vw - 20px))`,
            minHeight: `min(${minHeight}px, calc(100dvh - ${DOCK_SPACE}px))`,
            maxWidth: "calc(100vw - 20px)",
            maxHeight: `calc(100dvh - ${MENUBAR + 16}px)`,
            left: placed ? `${placed.x}px` : "50%",
            top: placed ? `${placed.y}px` : "50%",
            transform: placed ? "none" : "translate(-50%, -50%)",
          };

    return (
      <section
        ref={wrapperRef}
        data-window-wrapper={windowKey}
        onPointerDownCapture={() => focusWindow?.(windowKey)}
        style={{ position: "absolute", zIndex, ...layout }}
        className="window-wrapper"
      >
        <Component {...props} data={windowState?.data ?? props.data ?? null} />
        {!isMaximized && !mobile &&
          RESIZE_HANDLES.map(([direction, className]) => (
            <div
              key={direction}
              onPointerDown={(event) => beginResize(event, direction)}
              className={`absolute z-[100] ${className}`}
              style={{ touchAction: "none", userSelect: "none" }}
              aria-hidden="true"
            />
          ))}
      </section>
    );
  };

  WrappedComponent.displayName = `WindowWrapper(${Component.displayName || Component.name || windowKey})`;
  return WrappedComponent;
};

export default WindowWrapper;
