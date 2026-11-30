import { useState } from 'react';
import { CANDIDATE_INFO, METRICS } from '@/data/home';

export default function HeroSection() {
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(CANDIDATE_INFO.email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${CANDIDATE_INFO.email}`;
        }
    };

    return (
        <section className="py-4 lg:py-8">
            <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.25fr_0.95fr] lg:px-8">
                <div>
                    <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-sand bg-white px-3.5 py-1.5 text-[13px] font-semibold text-ink">
                        <span
                            className="h-2 w-2 rounded-full bg-emerald-600"
                            aria-hidden="true"
                        />
                        <span>{CANDIDATE_INFO.availabilityBadge}</span>
                    </div>

                    <h1 className="font-display text-4xl leading-[1.06] font-bold tracking-tight sm:text-5xl lg:text-[64px]">
                        Hi, I&apos;m {CANDIDATE_INFO.name}. Full-Stack Web
                        Developer.
                    </h1>

                    <p className="mt-6 mb-8 max-w-[560px] text-lg text-stone lg:text-[19px]">
                        Full-stack developer with{' '}
                        <strong className="font-semibold text-ink">
                            7+ years&apos; commercial experience
                        </strong>{' '}
                        building web applications end to end with{' '}
                        <strong className="font-semibold text-ink">
                            PHP (Laravel)
                        </strong>{' '}
                        and{' '}
                        <strong className="font-semibold text-ink">
                            Ruby on Rails
                        </strong>{' '}
                        on the backend,{' '}
                        <strong className="font-semibold text-ink">
                            React.js
                        </strong>{' '}
                        on the frontend, and{' '}
                        <strong className="font-semibold text-ink">
                            MySQL
                        </strong>{' '}
                        and{' '}
                        <strong className="font-semibold text-ink">
                            PostgreSQL
                        </strong>{' '}
                        on{' '}
                        <strong className="font-semibold text-ink">AWS</strong>.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <a
                            href="#experience"
                            className="inline-flex min-h-12 items-center rounded-full border-2 border-ink bg-ink px-6 font-semibold text-paper transition hover:border-brand hover:bg-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:outline-none"
                        >
                            View experience
                        </a>
                        <a
                            href={CANDIDATE_INFO.cvUrl}
                            download
                            className="inline-flex min-h-12 items-center rounded-full border-2 border-ink px-6 font-semibold transition hover:bg-ink hover:text-paper focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:outline-none"
                        >
                            Download CV (PDF)
                        </a>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-semibold">
                        <a
                            href={CANDIDATE_INFO.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-sand underline-offset-4 hover:text-brand hover:decoration-brand"
                        >
                            GitHub ↗
                        </a>
                        <a
                            href={CANDIDATE_INFO.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-sand underline-offset-4 hover:text-brand hover:decoration-brand"
                        >
                            LinkedIn ↗
                        </a>
                        <button
                            type="button"
                            onClick={handleCopyEmail}
                            className="inline-flex items-center gap-1.5 rounded text-stone hover:text-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
                        >
                            <span>
                                {copied ? 'Copied!' : CANDIDATE_INFO.email}
                            </span>
                            <span className="rounded bg-sand/70 px-2 py-0.5 text-xs text-ink">
                                Copy
                            </span>
                        </button>
                    </div>
                </div>

                <div className="flex h-[400px] items-center justify-center rounded-t-[240px] rounded-b-3xl border-2 border-dashed border-stone/50 bg-sand p-6 text-center text-sm text-stone lg:h-[460px]">
                    [Portrait photo · 4:5 ratio · clean neutral background]
                </div>
            </div>

            <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-5 px-6 lg:grid-cols-4 lg:px-8">
                {METRICS.map((metric) => (
                    <div
                        key={metric.label}
                        className="rounded-3xl border border-sand bg-white p-7"
                    >
                        <p className="font-display text-3xl font-bold lg:text-4xl">
                            {metric.value}
                        </p>
                        <p className="mt-1 text-sm text-stone">
                            {metric.label}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
