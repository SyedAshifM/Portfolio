import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Project } from '../data/portfolio';

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

export const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [imageIndex, setImageIndex] = useState(0);
  useEffect(() => { setImageIndex(0); }, [project]);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!project) return;

    const originalOverflow = document.body.style.overflow;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    // The dialog lives inside main, so hide only its sibling sections from keyboard interaction.
    const siblings = Array.from(document.querySelectorAll('main > section, header, footer')).filter((element) => !element.contains(dialogRef.current));
    const previousInert = siblings.map((element) => element.hasAttribute('inert'));
    siblings.forEach((element) => element.setAttribute('inert', ''));
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const items = dialogRef.current?.querySelectorAll<HTMLElement>('button, a[href], input, textarea, [tabindex="0"]');
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', trapFocus);

    return () => {
      document.body.style.overflow = originalOverflow;
      siblings.forEach((element, index) => { if (!previousInert[index]) element.removeAttribute('inert'); });
      document.removeEventListener('keydown', trapFocus);
      opener?.focus();
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-black/70 px-5 py-8 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onMouseDown={onClose}
        >
          <motion.div
            ref={dialogRef}
            className="max-h-[90vh] w-full max-w-6xl overflow-auto overscroll-contain rounded-brand border border-line bg-panel shadow-card"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.22 }}
            onMouseDown={(event) => event.stopPropagation()}
            onWheel={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-panel px-4 py-3">
              <p className="text-sm font-medium text-white">{project.title}</p>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="inline-grid size-10 shrink-0 place-items-center rounded-full border border-line text-white focus:outline-none focus:ring-2 focus:ring-accent"
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </div>
            <div className="relative aspect-[8/5] w-full overflow-hidden bg-[#f6f7f9]">
              <img src={project.gallery[imageIndex]?.image ?? project.image} alt={project.gallery[imageIndex]?.caption ?? project.title} className="absolute inset-0 h-full w-full object-contain" loading="lazy" />
            </div>
            <div className="space-y-6 p-6 sm:p-8">
              {project.gallery.length > 1 && (
                <div className="flex flex-wrap gap-2" aria-label="Project screenshots">
                  {project.gallery.map((shot, index) => <button key={shot.caption} type="button" aria-pressed={index === imageIndex} onClick={() => setImageIndex(index)} className={`rounded border px-3 py-2 text-xs ${index === imageIndex ? 'border-accent text-accent' : 'border-line text-zinc-300'}`}>{shot.caption}</button>)}
                </div>
              )}
              <div>
                <p className="text-sm font-medium text-accent">{project.subtitle}</p>
                <h3 id="project-modal-title" className="mt-2 text-3xl font-semibold text-white">
                  {project.title}
                </h3>
              </div>
              <p className="text-xs text-zinc-400">{project.period}</p>
              <p className="text-sm font-medium text-accent">My role: {project.contribution}</p>
              {[
                ['The problem', project.problem],
                ['Engineering approach', project.approach],
                ['Delivery & integration', project.delivery],
              ].map(([heading, body]) => (
                <section key={heading}>
                  <h4 className="mb-2 text-lg font-semibold text-white">{heading}</h4>
                  <p className="leading-7 text-zinc-300">{body}</p>
                </section>
              ))}
              <div>
                <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">Key Contributions</h4>
                <ul className="grid gap-3 text-sm leading-6 text-zinc-300 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <CheckCircle2 size={16} className="mt-1 shrink-0 text-accent" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span key={item} className="rounded-full border border-line bg-white/[0.04] px-3 py-1 text-sm text-zinc-300">
                    {item}
                  </span>
                ))}
              </div>
              {(project.github || project.live) && (
                <div className="flex flex-wrap gap-3">
                  {project.github && (
                    <a className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-zinc-950" href={project.github} target="_blank" rel="noreferrer">
                      <Github size={16} /> GitHub
                    </a>
                  )}
                  {project.live && (
                    <a className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-white" href={project.live} target="_blank" rel="noreferrer">
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
