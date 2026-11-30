import { Head } from '@inertiajs/react';
import Navbar from "@/components/Home/navbar";
import {CANDIDATE_INFO} from "@/data/home";
import ProjectsSection from "@/components/Home/projects-section";
import AboutSection from "@/components/Home/about-section";
import ContactSection from "@/components/Home/contact-section";
import Footer from "@/components/Home/footer";
import HeroSection from "@/components/Home/hero-section";
import ExperienceSection from "@/components/Home/experience-section";
import SkillsSection from "@/components/Home/skills-section";

export default function Index() {
    return (
        <>
            <Head title={CANDIDATE_INFO.title}>
                <meta name="description" content={CANDIDATE_INFO.description} />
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
