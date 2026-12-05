import { Brain, Layers3 } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const mlProjects = [
  {
    name: "Chromatica",
    category: "Computer Vision · Deep Learning",
    label: "PRETRAINED MODEL — NOT TRAINED FROM SCRATCH",
    description:
      "A computer vision application that colorizes grayscale (monochrome) images using a pretrained Caffe deep neural network executed through OpenCV's DNN module in the CIE L*a*b* color space. It extracts the luminance channel, predicts chrominance channels via forward inference, and reconstructs a full-color image.",
    highlights: [
      "Grayscale image colorization with plausible chrominance inference",
      "OpenCV DNN integration (readNetFromCaffe, blobFromImage, forward)",
      "CIE LAB color-space processing preserving original L-channel structure",
      "313 quantized ab colour bins from the ECCV 2016 reference model",
      "Output image generation written to disk with OpenCV",
    ],
    techStack: ["Python", "NumPy", "OpenCV (cv2)", "OpenCV DNN", "Caffe (pretrained)"],
    github: "https://github.com/SonamNarula/chromatica-image-colorization",
    disclaimer:
      "Chromatica uses an existing pretrained model (Colorful Image Colorization, ECCV 2016). No neural network training is performed in this repository. Predicted colors are statistically plausible estimates, not ground truth.",
  },
  {
    name: "CardioSense",
    category: "Machine Learning · Classification",
    label: "EDUCATIONAL PROJECT — NOT A MEDICAL TOOL",
    description:
      "A machine learning classification project for heart disease prediction using patient health attributes. The pipeline inspects the dataset, removes duplicates, scales numerical features, encodes categorical features, and compares KNN, Decision Tree, and Random Forest classifiers using stratified 5-fold cross-validation.",
    highlights: [
      "Dataset inspection, duplicate removal and preprocessing",
      "Numerical feature scaling and categorical feature encoding",
      "KNN / Decision Tree / Random Forest comparison",
      "Stratified 5-fold cross-validation and held-out test evaluation",
      "Random Forest selected (CV ROC-AUC 0.8995)",
      "Saved model pipeline (joblib) + Flask prediction interface",
    ],
    metrics: [
      { label: "CV ROC-AUC (Random Forest)", value: "0.8995" },
      { label: "Test Accuracy", value: "0.7869" },
      { label: "Test ROC-AUC", value: "0.8983" },
    ],
    techStack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "Joblib", "Flask"],
    github: "https://github.com/SonamNarula/CardioSense",
    disclaimer:
      "Results are from a single train/test split on a small educational dataset (303 records, 13 features). Not evidence of clinical performance. Not a medical diagnostic tool.",
  },
];

const MLShowcase = () => {
  return (
    <section id="ml-showcase" className="section section-bg">
      <div className="container">
        <ScrollReveal className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1 text-[10px] font-semibold text-accent dark:text-accent/90 mb-4">
                <Layers3 size={14} strokeWidth={1.6} />
                Machine Learning &amp; Computer Vision
              </div>
              <h2 className="section-title">Work I'm building in AI</h2>
              <p className="section-subtitle">
                My ML and computer vision work spans deep learning inference, classical classification, and production-facing Flask interfaces. Each project uses verified data and honest evaluation.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-10">
          {mlProjects.map((project, i) => {
            const Icon = project.name === "Chromatica" ? Brain : Layers3;
            return (
              <ScrollReveal key={project.name} delay={i * 0.1}>
                <article
                  className="ml-case-card border border-accent/10 bg-panel shadow-xl overflow-hidden flex flex-col"
                >
                  <div className="flex items-center justify-between gap-3 px-6 pt-6">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-accent/90">
                      {project.category}
                    </span>
                    <span className="text-[9px] font-medium text-text-muted bg-surface/50 px-2 py-0.5 rounded border border-border/50">
                      {project.label}
                    </span>
                  </div>

                  <div className="px-6 pb-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-accent/20 bg-accent/5 mb-4 text-accent dark:text-accent/80">
                      <Icon size={20} strokeWidth={1.6} />
                    </div>
                    <h2 className="text-xl font-semibold text-ink tracking-tight mb-2">
                      {project.name}
                    </h2>
                    <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-4">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.map((tech, j) => (
                        <span key={j} className="skill-badge">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {project.metrics && (
                      <div className="grid grid-cols-3 gap-3 mb-4">
                        {project.metrics.map((m, j) => (
                          <div
                            key={j}
                            className="rounded-lg border border-border bg-surface p-3 text-center"
                          >
                            <div className="text-xs font-bold text-accent dark:text-accent/80">
                              {m.value}
                            </div>
                            <div className="text-[10px] text-text-muted">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <ul className="space-y-2 text-sm text-text-secondary leading-relaxed mb-6">
                      {project.highlights.map((h, j) => (
                        <li key={j} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="px-6 pb-8 border-t border-border/50 flex items-center justify-between">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-accent/20 bg-accent/5 px-4 py-3 text-xs font-semibold text-accent hover:bg-accent hover:text-white transition-colors"
                    >
                      View on GitHub
                    </a>
                    <p className="text-[10px] text-text-muted leading-relaxed max-w-[200px]">
                      {project.disclaimer}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MLShowcase;
