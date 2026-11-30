import { CANDIDATE_INFO } from '@/data/home';

export default function Footer() {
    return (
        <footer className="bg-ink py-8 text-sm text-paper">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 lg:px-8">
                <span>© 2026 {CANDIDATE_INFO.name}. All rights reserved.</span>
                <span className="flex gap-5">
                    <a
                        href={CANDIDATE_INFO.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-brand-light"
                    >
                        GitHub
                    </a>
                    <a
                        href={CANDIDATE_INFO.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-brand-light"
                    >
                        LinkedIn
                    </a>
                    <a href="#top" className="hover:text-brand-light">
                        Back to top ↑
                    </a>
                </span>
            </div>
        </footer>
    );
}
