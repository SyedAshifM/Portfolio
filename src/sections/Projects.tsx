import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github, Maximize2 } from 'lucide-react';
import { useState } from 'react';
import { ProjectModal } from '../components/ProjectModal';
import { Section } from '../components/Section';
import { portfolio, type Project } from '../data/portfolio';
import { fadeUp, stagger } from '../utils/motion';

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <Section id="projects" eyebrow="Selected Projects" title="Enterprise work, from workflow to deployment.">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid gap-12 lg:auto-rows-fr"
      >
        {portfolio.projects.map((project) => (
          <motion.article key={project.title} variants={fadeUp} className="group grid min-w-0 overflow-hidden rounded-brand border border-line bg-panel lg:min-h-[540px] lg:grid-cols-[1.1fr_1fr]">
            <button
              type="button"
              onClick={() => setSelectedProject(project)}
              className="relative block aspect-[8/5] w-full overflow-hidden border-b border-line bg-[#f6f7f9] text-left focus-visible:outline-offset-[-4px] lg:aspect-auto lg:border-b-0 lg:border-r"
              aria-label={`Open details for ${project.title}`}
            >
              <img src={project.image} alt={`${project.title} project preview`} loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
              <span className="absolute right-4 top-4 inline-grid size-10 place-items-center rounded-full media-control">
                <Maximize2 size={17} />
              </span>
            </button>
            <div className="min-w-0 space-y-5 p-6 sm:p-8">
              <div>
                <p className="text-sm font-medium text-accent">{project.subtitle}</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">{project.title}</h3>
                <p className="mt-2 text-xs text-zinc-400">{project.period}</p>
              </div>
              <p className="leading-7 text-zinc-300">{project.description}</p>
              <p className="text-sm font-medium text-white">My role: {project.contribution}</p>
              <ul className="grid gap-2 text-sm leading-6 text-zinc-300">
                {project.features.slice(0, 3).map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <CheckCircle2 size={16} className="mt-1 shrink-0 text-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {project.tech.slice(0, 6).map((item) => (
                  <span key={item} className="rounded-full border border-line bg-white/[0.04] px-3 py-1 text-xs text-zinc-300">
                    {item}
                  </span>
                ))}
              </div>
              <button type="button" onClick={() => setSelectedProject(project)} className="inline-flex items-center gap-2 text-sm font-semibold text-accent">Explore case study <ArrowUpRight size={17} /></button>
              {(project.github || project.live) && (
                <div className="flex gap-3">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10">
                      <Github size={16} /> GitHub
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200">
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </motion.div>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </Section>
  );
};
