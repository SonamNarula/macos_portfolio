const DesktopWallpaper = () => (
  <div
    className="fixed inset-0 z-0 overflow-hidden"
    aria-hidden="true"
  >
    <img
      src="/images/wallpaper.png"
      alt=""
      className="absolute inset-0 w-full h-full object-cover"
      draggable="false"
    />
    <div
      className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 dark:to-black/50"
    />
    <div
      className="absolute inset-0 bg-[radial-gradient(600px_400px_at_20%_-10%,rgba(91,143,249,0.10),transparent) dark:bg-[radial-gradient(600px_400px_at_80%_-20%,rgba(47,111,245,0.06),transparent)]"
    />
  </div>
);

export default DesktopWallpaper;
