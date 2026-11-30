import { useState } from 'react';
import { CANDIDATE_INFO } from '@/data/home';

const NAV_LINKS = [
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#about', label: 'About' },
    { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-sand bg-paper/95 backdrop-blur">
            <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-6 lg:px-8">
                <a
                    href="#top"
                    className="rounded-md font-display text-[22px] font-bold focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
                >
                    {CANDIDATE_INFO.initials}
                    <span className="text-brand">.</span>
                </a>

                <nav
                    aria-label="Primary navigation"
                    className="hidden gap-8 text-[15px] font-medium md:flex"
                >
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="rounded hover:text-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <a
                        href="#contact"
                        className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 text-[15px] font-semibold text-paper transition hover:bg-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:outline-none"
                    >
                        Hire me
                    </a>
                    <button
                        type="button"
                        aria-expanded={menuOpen}
                        aria-controls="mobileNav"
                        aria-label="Toggle menu"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none md:hidden"
                    >
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            aria-hidden="true"
                        >
                            <path d="M4 7h16M4 12h16M4 17h16" />
                        </svg>
                    </button>
                </div>
            </div>

            {menuOpen && (
                <nav
                    id="mobileNav"
                    aria-label="Mobile navigation"
                    className="flex flex-col gap-4 border-t border-sand bg-paper px-6 py-4 font-medium md:hidden"
                >
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="py-1 hover:text-brand"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    );
}
