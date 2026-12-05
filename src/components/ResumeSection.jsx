import { FileText, Download } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const ResumeSection = () => {
  const RESUME_URL = "/files/Sonam_Narula_Resume_Updated%20(1).pdf";

  return (
    <section id="resume" className="section section-bg">
      <div className="container">
        <ScrollReveal className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-10">
            <div>
              <h2 className="section-title">Resume</h2>
              <p className="section-subtitle">
                Download or view my full resume.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-xl-xl border border-border bg-panel p-8 lg:p-12 flex flex-col items-center justify-center min-h-[360px]">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-surface mb-6 text-text-muted">
                <FileText size={40} strokeWidth={1.4} />
              </div>
              <h3 className="text-base font-semibold text-ink mb-2">Sonam_Narula_Resume.pdf</h3>
              <p className="text-sm text-text-secondary mb-8 text-center">
                Computer Science undergraduate at JECRC University — DSA, competitive programming, full-stack and AI/ML.
              </p>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold text-text-secondary hover:bg-surface-hover hover:text-ink transition-colors dark:hover:bg-white/10"
              >
                <Download size={16} strokeWidth={1.6} /> View PDF
              </a>
            </div>

            <div className="rounded-xl border border-border bg-panel p-8">
              <div className="flex items-center gap-3 mb-6">
                <Download size={20} strokeWidth={1.6} className="text-text-muted" />
                <h3 className="text-base font-semibold text-ink">Quick facts</h3>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between border-b border-border/50 pb-3">
                  <span className="text-sm text-text-secondary">Name</span>
                  <span className="text-sm font-medium text-ink">Sonam Narula</span>
                </div>
                <div className="flex justify-between border-b border-border/50 pb-3">
                  <span className="text-sm text-text-secondary">Role</span>
                  <span className="text-sm font-medium text-ink">
                    CS Undergraduate · Aspiring Software Engineer
                  </span>
                </div>
                <div className="flex justify-between border-b border-border/50 pb-3">
                  <span className="text-sm text-text-secondary">University</span>
                  <span className="text-sm font-medium text-ink">
                    JECRC University (Class of 2027)
                  </span>
                </div>
                <div className="flex justify-between border-b border-border/50 pb-3">
                  <span className="text-sm text-text-secondary">Focus</span>
                  <span className="text-sm font-medium text-ink">
                    DSA · Competitive Programming · AI/ML · Full-Stack
                  </span>
                </div>
                <div className="flex justify-between border-b border-border/50 pb-3">
                  <span className="text-sm text-text-secondary">Email</span>
                  <span className="text-sm font-medium text-ink">
                    sonamnarula2108@gmail.com
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ResumeSection;
