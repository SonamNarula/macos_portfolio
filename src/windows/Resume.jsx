import WindowWrapper from "../components/WindowWrapper";
import WindowControls from "../components/WindowControls";

const Resume = () => {
  return (
    <div className="flex h-full w-full min-h-0 flex-col overflow-hidden rounded-xl bg-surface shadow-2xl">
      <div id="window-header" className="flex h-14 shrink-0 items-center justify-between border-b border-line bg-soft px-4">
        <WindowControls target="resume" />
        <h2 className="flex-1 text-center text-sm font-semibold text-fg">
          Sonam_Narula_Resume.pdf
        </h2>

        <div className="flex items-center">
          <a
            href="/files/Sonam_Narula_Resume.pdf?v=20261127"
            target="_blank"
            rel="noopener noreferrer"
            className="mr-1 rounded-md px-3 py-1 text-xs font-medium text-fg hover:bg-hoverbg"
          >
            Open
          </a>

          <a
            href="/files/Sonam_Narula_Resume.pdf?v=20261127"
            download="Sonam_Narula_Resume.pdf"
            className="rounded-md px-3 py-1 text-xs font-medium text-fg hover:bg-hoverbg"
          >
            Download
          </a>
        </div>
      </div>

      <iframe
        src="/files/Sonam_Narula_Resume.pdf?v=20261127"
        title="Sonam Narula Resume"
        className="h-full w-full flex-1 bg-soft"
      />
    </div>
  );
};

const ResumeWindow = WindowWrapper(Resume, "resume");
export default ResumeWindow;