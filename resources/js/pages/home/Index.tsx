import { Head } from '@inertiajs/react';
import Navbar from '@/components/Home/navbar';
import { CANDIDATE_INFO } from '@/data/home';
import ProjectsSection from '@/components/Home/projects-section';
import AboutSection from '@/components/Home/about-section';
import ContactSection from '@/components/Home/contact-section';
import Footer from '@/components/Home/footer';
import HeroSection from '@/components/Home/hero-section';
import ExperienceSection from '@/components/Home/experience-section';
import SkillsSection from '@/components/Home/skills-section';

const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: CANDIDATE_INFO.name,
    jobTitle: 'Full-Stack Web Developer',
    url: 'https://divyashrestha.com.np',
    email: `mailto:${CANDIDATE_INFO.email}`,
    telephone: CANDIDATE_INFO.phoneHref.replace('tel:', ''),
    address: {
        '@type': 'PostalAddress',
        addressLocality: 'London',
        addressCountry: 'GB',
    },
    knowsLanguage: ['English', 'Nepali', 'Hindi'],
    sameAs: [CANDIDATE_INFO.githubUrl, CANDIDATE_INFO.linkedinUrl],
};

export default function Index() {
    return (
        <>
            <Head title={CANDIDATE_INFO.title}>
                <meta name="description" content={CANDIDATE_INFO.description} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(personJsonLd),
                    }}
                />
            </Head>

            <Navbar />

            <main id="top">
                <HeroSection />
                <ExperienceSection />
                <SkillsSection />
                <ProjectsSection />
                <AboutSection />
                <ContactSection />
            </main>

            <Footer />
        </>
    );
}
