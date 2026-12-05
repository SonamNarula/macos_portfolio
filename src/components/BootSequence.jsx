import { useState, useEffect } from "react";
import { Apple, CheckCircle2, Power } from "lucide-react";

const BOOT_LINES = [
  { label: "Loading kernel...", ok: true },
  { label: "Initializing SonamOS desktop environment", ok: true },
  { label: "Mounting wallpaper layer", ok: true },
  { label: "Starting WindowServer", ok: true },
  { label: "Loading Dock and Menu Bar", ok: true },
  { label: "Initializing SonamAI assistant", ok: true },
  { label: "Welcome to SonamOS", ok: true },
];

const BootSequence = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (step < BOOT_LINES.length - 1) {
        setStep((s) => s + 1);
      } else {
        setComplete(true);
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [step]);

  const skip = () => {
    setComplete(true);
    setTimeout(onComplete, 100);
  };

  if (complete) {
    setTimeout(onComplete, 300);
    return null;
  }

  const current = BOOT_LINES[step] || BOOT_LINES[BOOT_LINES.length - 1];
  const progress = ((step + 1) / BOOT_LINES.length) * 100;

  return (
    <div
      className="fixed inset-0 z-[300] bg-black dark:bg-black flex items-center justify-center"
    >
      <div className="relative w-full max-w-md p-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-8">
          <Apple size={24} strokeWidth={1.8} className="text-text" />
          <span className="text-sm font-semibold text-text tracking-wide">SonamOS</span>
        </div>

        <div className="mb-6 text-[13px] font-medium text-text-secondary">
          {current.label}
        </div>

        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mb-6">
          <div
            className="h-full bg-blue-500 dark:bg-blue-400 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex flex-col gap-2 text-xs text-text-muted">
          {BOOT_LINES.map((line, i) => (
            <div
              key={i}
              className={`flex items-center gap-2 ${i < step ? "text-green-400" : i === step ? "text-blue-400" : "text-white/40"}`}
            >
              {i <= step ? <CheckCircle2 size={10} strokeWidth={1.4} fill={i < step ? "currentColor" : "none"} /> : <Power size={10} strokeWidth={1.4} />}
              <span>{line.label}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={skip}
          className="mt-8 text-xs font-medium text-blue-400 underline hover:text-blue-300 transition-colors"
          aria-label="Skip boot sequence"
        >
          Skip
        </button>
      </div>
    </div>
  );
};

export default BootSequence;
