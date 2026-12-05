import useWindowStore from "../store/window.js";

// Runs a navigation target: either an external link or a SonamOS window.
export function runTarget(target) {
  if (!target) return;
  if (target.href) {
    if (target.href.startsWith("mailto:")) window.location.href = target.href;
    else window.open(target.href, "_blank", "noopener,noreferrer");
    return;
  }
  useWindowStore.getState().openWindow(target.window, target.data ?? null);
}
