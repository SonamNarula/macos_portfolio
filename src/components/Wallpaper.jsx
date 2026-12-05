import useUiStore from "../store/ui.js";

const Wallpaper = () => {
  const wallpaper = useUiStore((state) => state.wallpaper);
  return <div className="wallpaper" data-wp={wallpaper} aria-hidden="true" />;
};

export default Wallpaper;
