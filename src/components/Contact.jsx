import { Mail, Laptop, Link, Code2 } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const EMAIL = "sonamnarula2108@gmail.com";

const links = [
  {
    name: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: Mail,
    color: "border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400",
  },
  {
    name: "GitHub",
    value: "github.com/SonamNarula",
    href: "https://github.com/SonamNarula",
    icon: Laptop,
    color: "border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/60 text-gray-700 dark:text-gray-300",
  },
  {
    name: "LinkedIn",
    value: "linkedin.com/in/sonamnarula",
    href: "https://www.linkedin.com/in/sonamnarula/",
    icon: Link,
    color: "border-blue-200 dark:border-blue-900/30 bg-blue-50 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400",
  },
  {
    name: "LeetCode",
    value: "leetcode.com/u/sonamnarula2005",
    href: "https://leetcode.com/u/sonamnarula2005/",
    icon: Code2,
    color: "border-orange-200 dark:border-orange-900/30 bg-orange-50 dark:bg-orange-900/10 text-orange-600 dark:text-orange-400",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="section section-bg">
      <div className="container">
        <ScrollReveal className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-10">
            <div>
              <h2 className="section-title">Get in touch</h2>
              <p className="section-subtitle">
                Have an opportunity, an interesting idea, or just want to talk tech? I'd love to hear from you.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-xl-xl border border-border bg-panel p-8 lg:p-12">
              <div className="flex items-start gap-4">
                <div className="shrink-0 flex h-11 w-11 items-center justify-center rounded-lg border border-accent/20 bg-accent/5 mt-0.5 text-accent dark:text-accent/80">
                  <Mail size={20} strokeWidth={1.6} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-semibold text-ink mb-2">Email directly</h3>
                  <p className="text-sm text-text-secondary mb-4 leading-relaxed">
                    {EMAIL}
                  </p>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-accent/20 bg-accent/5 px-4 py-2.5 text-xs font-semibold text-accent hover:bg-accent hover:text-white transition-colors"
                  >
                    Send email
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-panel p-8 lg:p-12">
              <h3 className="text-base font-semibold text-ink mb-6">Find me online</h3>
              <div className="space-y-3">
                {links.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      target={link.name === "Email" ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-sm font-medium transition-colors ${link.color} hover:bg-surface`}
                    >
                      <Icon size={18} strokeWidth={1.6} />
                      <span className="truncate text-ink">{link.name}</span>
                      <span className="ml-auto text-xs font-medium text-text-muted">
                        {link.value}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Contact;
