import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Dock from "./components/Dock";
import Wallpaper from "./components/Wallpaper";
import Spotlight from "./components/Spotlight";
import ControlCenter from "./components/ControlCenter";
import Launcher from "./components/Launcher";

import Safari from "./windows/Safari";
import Finder from "./windows/Finder";
import Terminal from "./windows/Terminal";
import Contact from "./windows/Contact";
import Photos from "./windows/Photos";
import Resume from "./windows/Resume";
import Text from "./windows/Text";
import Image from "./windows/Image";
import MLLab from "./windows/MLLab";
import SonamAI from "./windows/SonamAI";

import useUiStore from "./store/ui";
import useWindowStore from "./store/window";

const isTyping = (target) => target?.closest?.("input:not([type=range]), textarea, select, [contenteditable=true]");

const App = () => {
  const theme = useUiStore((state) => state.theme);
  const reduceMotion = useUiStore((state) => state.reduceMotion);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.motion = reduceMotion ? "reduce" : "full";
  }, [reduceMotion]);

  useEffect(() => {
    const onKeyDown = (event) => {
      const ui = useUiStore.getState();
      const wm = useWindowStore.getState();

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (ui.spotlightOpen) ui.closeSpotlight();
        else ui.openSpotlight();
        return;
      }
      if (event.key === "Escape") {
        if (ui.spotlightOpen) return ui.closeSpotlight();
        if (ui.controlOpen) return ui.closeControl();
        if (ui.menu) return ui.setMenu(null);
        if (!isTyping(event.target) && wm.activeWindow) wm.closeWindow(wm.activeWindow);
        return;
      }
      if (event.altKey && wm.activeWindow) {
        const code = event.code;
        if (code === "KeyW") wm.closeWindow(wm.activeWindow);
        else if (code === "KeyM") wm.minimizeWindow(wm.activeWindow);
        else if (code === "KeyF") wm.maximizeWindow(wm.activeWindow);
        else return;
        event.preventDefault();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <main className="relative h-dvh w-full overflow-hidden">
      <Wallpaper />
      <Navbar />
      <Home />
      <Dock />
      <Launcher />

      <Safari />
      <Finder />
      <MLLab />
      <SonamAI />
      <Terminal />
      <Contact />
      <Photos />
      <Resume />
      <Text />
      <Image />

      <ControlCenter />
      <Spotlight />
    </main>
  );
};

export default App;
