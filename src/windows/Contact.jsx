import { useState } from "react";
import {
  Copy,
  Check,
  Mail,
  Trophy,
  ExternalLink,
} from "lucide-react";

import WindowWrapper from "../components/WindowWrapper.jsx";
import WindowControls from "../components/WindowControls.jsx";

const EMAIL = "sonamnarula2108@gmail.com";

const socials = [
  { name: "GitHub", detail: "Explore my repositories", href: "https://github.com/SonamNarula", img: "/icons/github.png", fallback: "/icons/github.svg", color: "#24292f" },
  { name: "LinkedIn", detail: "Let's connect professionally", href: "https://www.linkedin.com/in/sonamnarula", img: "/icons/linkedin.png", fallback: "/icons/linkedin.svg", color: "#0A66C2" },
  { name: "LeetCode", detail: "My problem-solving profile", href: "https://leetcode.com/sonamnarula2005", img: "/icons/leetcode.png", color: "#8f5a14" },
  { name: "Codolio", detail: "My coding portfolio", href: "https://codolio.com/profile/0PG2lf5S", icon: Trophy, color: "#6554C0" },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="flex h-full w-full min-h-0 flex-col overflow-hidden rounded-xl bg-surface text-fg shadow-2xl">
      <header id="window-header" className="flex h-14 shrink-0 items-center justify-between border-b border-line bg-soft px-4">
        <WindowControls target="contact" />
        <h2 className="text-sm font-semibold text-fg">Contact Me</h2>
        <div className="w-10" />
      </header>

      <main className="min-h-0 flex-1 space-y-5 overflow-y-auto p-6">
        <div>
          <div className="mb-4 h-28 w-28 overflow-hidden rounded-3xl border border-line bg-soft shadow-sm">
            <img
              src="/images/sonam%20narula%207.JPG"
              alt="Sonam Narula"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <h3 className="text-xl font-bold">Let's Connect</h3>
          <p className="mt-1 text-sm leading-6 text-muted">
            Have an opportunity, an interesting idea, or just want to talk tech? I'd love to hear from you.
          </p>
        </div>

        <button type="button" onClick={handleCopy}
          className="flex w-full items-center justify-between gap-3 rounded-xl border border-line bg-soft p-4 text-left transition hover:bg-hoverbg">
          <span className="flex min-w-0 items-center gap-3">
            <Mail size={20} className="shrink-0 text-muted" />
            <span className="truncate text-sm font-medium text-fg">{EMAIL}</span>
          </span>
          {copied ? <Check size={19} className="shrink-0 text-ok" /> : <Copy size={19} className="shrink-0 text-muted" />}
        </button>
        {copied && <p className="text-xs text-ok">Email address copied!</p>}

        <div>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">Find me online</h4>
          <div className="grid grid-cols-2 gap-3">
            {socials.map((social) => {
              const Icon = social.icon;
              const fallback = social.fallback;
              return (
                <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer"
                  className="group flex min-h-28 flex-col justify-between rounded-xl p-4 text-white transition hover:-translate-y-1 hover:shadow-lg"
                  style={{ backgroundColor: social.color }}>
                  <div className="flex items-center justify-between">
                    {social.img ? (
                      <img
                        src={social.img}
                        alt=""
                        className="h-7 w-auto max-w-[44px] object-contain"
                        onError={(event) => {
                          if (fallback && !event.currentTarget.dataset.failed) {
                            event.currentTarget.dataset.failed = "1";
                            event.currentTarget.src = fallback;
                          }
                        }}
                      />
                    ) : (
                      <Icon size={23} />
                    )}
                    <ExternalLink size={14} className="opacity-60 transition group-hover:opacity-100" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{social.name}</p>
                    <p className="mt-1 text-xs text-white/90">{social.detail}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        <a href={`mailto:${EMAIL}`} className="block rounded-xl bg-accent-strong px-4 py-3 text-center text-sm font-semibold text-white transition hover:brightness-110">
          Send me an email
        </a>
      </main>
    </div>
  );
};

const ContactWindow = WindowWrapper(Contact, "contact");
export default ContactWindow;
