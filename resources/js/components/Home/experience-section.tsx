import { EDUCATION, EXPERIENCE } from '@/data/home';

export default function ExperienceSection() {
    return (
        <section id="experience" className="bg-white py-24">
            <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[1.45fr_0.95fr] lg:px-8">
                <div>
                    <p className="mb-3 text-[13px] font-semibold tracking-[.12em] text-brand uppercase">
                        Experience
                    </p>
                    <h2 className="mb-10 font-display text-4xl font-bold tracking-tight">
                        Where I&apos;ve worked
                    </h2>
                    <div className="space-y-5">
                        {EXPERIENCE.map((item) => (
                            <article
                                key={`${item.period}-${item.role}`}
                                className="rounded-3xl border border-sand bg-paper p-7"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] font-semibold text-stone">
                                    <span>{item.period}</span>
                                    <span>{item.location}</span>
                                </div>
                                <h3 className="mt-1 font-display text-xl font-bold">
                                    {item.role}
                                </h3>
                                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] text-stone">
                                    {item.bullets.map((bullet) => (
                                        <li key={bullet}>{bullet}</li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </div>

                <div>
                    <p className="mb-3 text-[13px] font-semibold tracking-[.12em] text-brand uppercase">
                        Education
                    </p>
                    <h2 className="mb-10 font-display text-4xl font-bold tracking-tight">
                        Academic background
                    </h2>
                    <div className="space-y-5">
                        {EDUCATION.map((edu) => (
                            <article
                                key={edu.degree}
                                className="rounded-3xl border border-sand bg-paper p-7"
                            >
                                <div
                                    className={`text-xs font-semibold tracking-wider uppercase ${
                                        edu.highlight
                                            ? 'text-brand'
                                            : 'text-stone'
                                    }`}
                                >
                                    {edu.period}
                                </div>
                                <h3 className="mt-1 font-display text-lg font-bold">
                                    {edu.degree}
                                </h3>
                                <p className="mt-1 text-sm font-medium text-ink">
                                    {edu.institution}
                                </p>
                                {edu.note && (
                                    <p className="mt-1 text-sm text-stone">
                                        {edu.note}
                                    </p>
                                )}
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
