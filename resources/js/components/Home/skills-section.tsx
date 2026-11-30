import { SKILL_GROUPS } from '@/data/home';

export default function SkillsSection() {
    return (
        <section id="skills" className="py-24">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
                <p className="mb-3 text-[13px] font-semibold tracking-[.12em] text-brand uppercase">
                    Core Skills
                </p>
                <h2 className="mb-10 font-display text-4xl font-bold tracking-tight">
                    Technical stack &amp; engineering practices
                </h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {SKILL_GROUPS.map((group) => (
                        <div
                            key={group.title}
                            className="rounded-3xl border border-sand bg-white p-7"
                        >
                            <h3 className="mb-4 font-display text-xl font-bold">
                                {group.title}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {group.items.map((skill) => (
                                    <span
                                        key={skill}
                                        className="rounded-full bg-brand-soft px-3 py-1 text-[13px] font-medium text-brand-deep"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
