import { CANDIDATE_INFO } from '@/data/home';

export default function AboutSection() {
    return (
        <section id="about" className="py-24">
            <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[0.95fr_1.25fr] lg:px-8">
                <div className="flex h-[380px] items-center justify-center rounded-3xl border-2 border-dashed border-stone/50 bg-sand p-6 text-center text-sm text-stone">
                    [Workspace / engineering setup photo · 1:1]
                </div>
                <div>
                    <p className="mb-3 text-[13px] font-semibold tracking-[.12em] text-brand uppercase">
                        Summary &amp; Profile
                    </p>
                    <h2 className="mb-5 font-display text-4xl leading-tight font-bold tracking-tight">
                        End-to-end web engineering across Agile teams and live
                        production systems.
                    </h2>
                    <p className="mb-3 text-stone">
                        Full-stack developer with 7+ years&apos; commercial
                        experience building web applications end to end: PHP
                        (Laravel) and Ruby on Rails on the backend, React.js on
                        the frontend, with MySQL and PostgreSQL databases on
                        AWS.
                    </p>
                    <p className="text-stone">
                        Experienced supporting live production systems,
                        modernising legacy software, mentoring junior
                        developers, and working across the full development
                        lifecycle in Agile teams while pursuing an MSc in
                        International Project Management in London.
                    </p>
                    <dl className="my-6 grid grid-cols-1 gap-3 border-y border-sand py-5 text-[15px] sm:grid-cols-2">
                        <div>
                            <dt className="inline font-semibold">Location:</dt>{' '}
                            <dd className="inline text-stone">
                                {CANDIDATE_INFO.location}
                            </dd>
                        </div>
                        <div>
                            <dt className="inline font-semibold">
                                Work eligibility:
                            </dt>{' '}
                            <dd className="inline text-stone">
                                {CANDIDATE_INFO.workEligibility}
                            </dd>
                        </div>
                        <div>
                            <dt className="inline font-semibold">
                                Availability:
                            </dt>{' '}
                            <dd className="inline text-stone">
                                {CANDIDATE_INFO.availabilitySummary}
                            </dd>
                        </div>
                        <div>
                            <dt className="inline font-semibold">Languages:</dt>{' '}
                            <dd className="inline text-stone">
                                {CANDIDATE_INFO.languages}
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>
        </section>
    );
}
