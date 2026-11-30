import { useState } from 'react';
import { PROJECT_FILTERS, PROJECTS } from '@/data/home';
import { ProjectFilterKey } from '@/types/home';

export default function ProjectsSection() {
    const [activeFilter, setActiveFilter] = useState<ProjectFilterKey>('all');

    const visibleProjects =
        activeFilter === 'all'
            ? PROJECTS
            : PROJECTS.filter((project) =>
                  project.categories.includes(activeFilter),
              );

    return (
        <section id="projects" className="bg-ink py-24 text-paper">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
                <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="mb-3 text-[13px] font-semibold tracking-[.12em] text-brand-light uppercase">
                            Selected work
                        </p>
                        <h2 className="font-display text-4xl font-bold tracking-tight">
                            Featured engineering work
                        </h2>
                    </div>

                    <div
                        role="group"
                        aria-label="Filter projects by category"
                        className="flex flex-wrap gap-2 text-sm font-semibold"
                    >
                        {PROJECT_FILTERS.map((filter) => {
                            const active = activeFilter === filter.key;
                            return (
                                <button
                                    key={filter.key}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => setActiveFilter(filter.key)}
                                    className={`rounded-full px-4 py-2 transition focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:outline-none ${
                                        active
                                            ? 'bg-paper text-ink'
                                            : 'bg-night-600 text-paper hover:bg-night-700'
                                    }`}
                                >
                                    {filter.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {visibleProjects.map((project) => (
                        <article
                            key={project.id}
                            className="flex flex-col overflow-hidden rounded-3xl border border-night-600 bg-night-700 transition hover:-translate-y-1"
                        >
                            <div className="flex h-48 items-center justify-center bg-night-600 p-4 text-center text-sm text-stone-300">
                                {project.placeholderLabel}
                            </div>
                            <div className="flex flex-1 flex-col p-6">
                                <div className="mb-2 text-xs font-semibold tracking-wider text-brand-light uppercase">
                                    {project.categoryLabel}
                                </div>
                                <h3 className="font-display text-[22px] font-bold">
                                    {project.title}
                                </h3>
                                <p className="mt-2 text-[14px] text-stone-300">
                                    {project.summary}
                                </p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {project.stack.map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-deep"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="mt-auto flex gap-5 border-t border-night-600 pt-4 text-sm font-semibold">
                                    <a
                                        href={project.primaryHref}
                                        className="hover:text-brand-light"
                                    >
                                        {project.primaryLabel}
                                    </a>
                                    <a
                                        href={project.repoHref}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:text-brand-light"
                                    >
                                        GitHub ↗
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
