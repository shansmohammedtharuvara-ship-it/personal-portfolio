import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { Reveal } from './Reveal';

type FilterCategory = 'All' | 'Web Apps' | 'Hackathons' | 'AI Experiments';
const CATEGORIES: FilterCategory[] = ['All', 'Web Apps', 'Hackathons', 'AI Experiments'];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="work" className="border-b border-white/10 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5C00]">
                Selected Builds
              </p>
              <h2 className="mt-2 font-display text-5xl font-extrabold uppercase tracking-tight text-white sm:text-6xl lg:text-7xl [text-wrap:balance]">
                WORK THAT <span className="text-[#FF5C00]">SHIPS</span>
              </h2>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 border border-white/15 bg-[#111111] p-1"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(category)}
                    className={`min-h-[40px] px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00] ${
                      isActive
                        ? 'bg-[#FF5C00] text-black'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delayMs={idx * 70}>
              <article className="group flex h-full flex-col justify-between border border-white/12 bg-[#111111] p-7 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#FF5C00]/70 hover:bg-[#151515]">
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
                    <span className="font-mono text-3xl font-bold tabular-nums text-[#FF5C00]">
                      {project.number}
                    </span>
                    <span className="text-xs font-medium text-zinc-400">
                      {project.year} · {project.location}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-3xl font-extrabold uppercase tracking-tight text-white transition-colors group-hover:text-[#FF5C00] sm:text-4xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {project.summary}
                  </p>

                  {/* Clean unboxed metadata with typographic separators */}
                  <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-zinc-400">
                    {project.techStack.map((tech, tIdx) => (
                      <span key={tech} className="inline-flex items-center gap-2">
                        <span>{tech}</span>
                        {tIdx < project.techStack.length - 1 && (
                          <span aria-hidden="true" className="text-[#FF5C00]">
                            /
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:text-[#FF5C00] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00]"
                  >
                    <span>Project Breakdown</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF5C00] transition-colors hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00]"
                    >
                      <span>GitHub Repo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-xl border border-white/20 bg-[#111111] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF5C00]">
                  Project {selectedProject.number} · {selectedProject.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-zinc-300 transition-colors hover:border-[#FF5C00] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {selectedProject.details}
            </p>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                Key Highlights
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-zinc-200">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#FF5C00]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-white/10 pt-4 text-xs font-semibold text-zinc-400">
              <span>Stack:</span>
              {selectedProject.techStack.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2 text-white">
                  <span>{tech}</span>
                  {idx < selectedProject.techStack.length - 1 && (
                    <span aria-hidden="true" className="text-[#FF5C00]">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="min-h-[42px] border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-300 transition-colors hover:border-white hover:text-white whitespace-nowrap shrink-0"
              >
                Close
              </button>
              {selectedProject.repoUrl && (
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 bg-[#FF5C00] px-5 py-2 text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-[#FF7324] whitespace-nowrap shrink-0"
                >
                  <span>Open on GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
