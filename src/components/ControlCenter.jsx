import { useEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";
import useUiStore from "../store/ui.js";
import { WALLPAPERS } from "../constants/wallpapers.js";

const ControlCenter = () => {
  const open = useUiStore((state) => state.controlOpen);
  const close = useUiStore((state) => state.closeControl);
  const theme = useUiStore((state) => state.theme);
  const setTheme = useUiStore((state) => state.setTheme);
  const wallpaper = useUiStore((state) => state.wallpaper);
  const setWallpaper = useUiStore((state) => state.setWallpaper);
  const reduceMotion = useUiStore((state) => state.reduceMotion);
  const setReduceMotion = useUiStore((state) => state.setReduceMotion);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (event) => {
      if (ref.current?.contains(event.target) || event.target.closest("[aria-label='Open Control Center']")) return;
      close();
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label="Control Center"
      className="glass control-in fixed right-2 top-11 z-[6500] w-[min(340px,calc(100vw-16px))] rounded-2xl p-3"
    >
      <section aria-labelledby="cc-appearance" className="rounded-xl bg-[var(--glass-hover)] p-3">
        <h2 id="cc-appearance" className="mb-2 text-xs font-semibold text-[var(--glass-muted)]">Appearance</h2>
        <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Appearance">
          {[
            ["light", "Light", Sun],
            ["dark", "Dark", Moon],
          ].map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={theme === id}
              onClick={() => setTheme(id)}
              className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                theme === id ? "border-transparent bg-[var(--accent-strong)] text-white" : "border-[var(--glass-border)] hover:bg-[var(--glass-hover)]"
              }`}
            >
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>
      </section>

      <section aria-labelledby="cc-wallpaper" className="mt-2 rounded-xl bg-[var(--glass-hover)] p-3">
        <h2 id="cc-wallpaper" className="mb-2 text-xs font-semibold text-[var(--glass-muted)]">Wallpaper</h2>
        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Wallpaper">
          {WALLPAPERS.map((wp) => (
            <button
              key={wp.id}
              type="button"
              role="radio"
              aria-checked={wallpaper === wp.id}
              onClick={() => setWallpaper(wp.id)}
              className={`overflow-hidden rounded-lg border-2 text-xs font-medium ${wallpaper === wp.id ? "border-[var(--accent)]" : "border-transparent"}`}
            >
              <span className="relative block h-14">
                <span className="wallpaper !absolute !inset-0" data-wp={wp.id} />
              </span>
              <span className="block py-1">{wp.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-2 flex items-center justify-between gap-3 rounded-xl bg-[var(--glass-hover)] p-3">
        <div>
          <h2 id="cc-motion" className="text-sm font-medium">Reduce motion</h2>
          <p className="text-xs text-[var(--glass-muted)]">Calms the wallpaper, Dock and window animations.</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={reduceMotion}
          aria-labelledby="cc-motion"
          onClick={() => setReduceMotion(!reduceMotion)}
          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${reduceMotion ? "bg-[var(--accent-strong)]" : "bg-[var(--glass-border)]"}`}
        >
          <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-[left] ${reduceMotion ? "left-[22px]" : "left-0.5"}`} />
        </button>
      </section>

      <p className="mt-3 px-1 text-[11px] leading-5 text-[var(--glass-muted)]">
        ⌘K or Ctrl K search · Esc closes the front window · ⌥W close · ⌥M minimize · ⌥F zoom
      </p>
    </div>
  );
};

export default ControlCenter;
