import { useForm } from '@inertiajs/react';
import { FormEvent, useState } from 'react';
import { store as contactStore } from '@/actions/App/Http/Controllers/ContactController';
import { CANDIDATE_INFO } from '@/data/home';

export default function ContactSection() {
    const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

    const { data, setData, post, processing, reset, errors } = useForm({
        name: '',
        email: '',
        message: '',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setSubmittedNotice(null);

        post(contactStore.url(), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setSubmittedNotice(
                    'Thanks for reaching out — your message has been sent.',
                );
            },
            onError: () => {
                setSubmittedNotice(
                    'Please check the highlighted fields and try again.',
                );
            },
            onHttpException: () => {
                setSubmittedNotice(
                    `Something went wrong — please email ${CANDIDATE_INFO.email} directly.`,
                );
            },
            onNetworkError: () => {
                setSubmittedNotice(
                    `Network error — please check your connection or email ${CANDIDATE_INFO.email} directly.`,
                );
            },
        });
    };

    return (
        <section id="contact" className="bg-white py-24">
            <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-2 lg:px-8">
                <div>
                    <p className="mb-3 text-[13px] font-semibold tracking-[.12em] text-brand uppercase">
                        Contact
                    </p>
                    <h2 className="mb-5 font-display text-4xl leading-tight font-bold tracking-tight lg:text-5xl">
                        Let&apos;s connect about full-stack roles in London.
                    </h2>
                    <p className="max-w-[440px] text-stone">
                        Based in London, available immediately, and eligible to
                        work in the UK for hybrid or full-time engineering
                        roles.
                    </p>
                    <ul className="mt-7 space-y-2 font-semibold">
                        <li>
                            <a
                                href={`mailto:${CANDIDATE_INFO.email}`}
                                className="hover:text-brand"
                            >
                                {CANDIDATE_INFO.email}
                            </a>
                        </li>
                        <li>
                            <a
                                href={CANDIDATE_INFO.phoneHref}
                                className="hover:text-brand"
                            >
                                {CANDIDATE_INFO.phone}
                            </a>
                        </li>
                        <li className="text-stone">
                            {CANDIDATE_INFO.location}
                        </li>
                    </ul>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="rounded-3xl border border-sand bg-paper p-8"
                >
                    <label
                        htmlFor="name"
                        className="mb-1.5 block text-sm font-semibold"
                    >
                        Name
                    </label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        placeholder="Your name"
                        aria-invalid={errors.name ? true : undefined}
                        aria-describedby={
                            errors.name ? 'name-error' : undefined
                        }
                        className="mb-1 min-h-12 w-full rounded-xl border-[1.5px] border-stone/70 bg-white px-3.5 focus:ring-2 focus:ring-brand focus:outline-none"
                    />
                    {errors.name && (
                        <p
                            id="name-error"
                            className="mb-3 text-xs font-medium text-red-600"
                        >
                            {errors.name}
                        </p>
                    )}

                    <label
                        htmlFor="email"
                        className="mt-3 mb-1.5 block text-sm font-semibold"
                    >
                        Email
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        inputMode="email"
                        spellCheck={false}
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        placeholder="you@company.com"
                        aria-invalid={errors.email ? true : undefined}
                        aria-describedby={
                            errors.email ? 'email-error' : undefined
                        }
                        className="mb-1 min-h-12 w-full rounded-xl border-[1.5px] border-stone/70 bg-white px-3.5 focus:ring-2 focus:ring-brand focus:outline-none"
                    />
                    {errors.email && (
                        <p
                            id="email-error"
                            className="mb-3 text-xs font-medium text-red-600"
                        >
                            {errors.email}
                        </p>
                    )}

                    <label
                        htmlFor="message"
                        className="mt-3 mb-1.5 block text-sm font-semibold"
                    >
                        Message
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        autoComplete="off"
                        value={data.message}
                        onChange={(e) => setData('message', e.target.value)}
                        placeholder="Tell me about the role, team, or project..."
                        aria-invalid={errors.message ? true : undefined}
                        aria-describedby={
                            errors.message ? 'message-error' : undefined
                        }
                        className="mb-1 w-full resize-y rounded-xl border-[1.5px] border-stone/70 bg-white px-3.5 py-3 focus:ring-2 focus:ring-brand focus:outline-none"
                    />
                    {errors.message && (
                        <p
                            id="message-error"
                            className="mb-3 text-xs font-medium text-red-600"
                        >
                            {errors.message}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={processing}
                        className="mt-3 inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-semibold text-paper transition hover:bg-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-60"
                    >
                        {processing ? 'Sending...' : 'Send message'}
                    </button>

                    {submittedNotice && (
                        <p
                            role="status"
                            aria-live="polite"
                            className="mt-3 text-sm font-medium text-stone"
                        >
                            {submittedNotice}
                        </p>
                    )}
                </form>
            </div>
        </section>
    );
}
