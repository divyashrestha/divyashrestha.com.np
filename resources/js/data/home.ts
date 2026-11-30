import {
    EducationItem,
    ExperienceItem,
    MetricItem,
    ProjectFilterKey,
    ProjectItem,
    SkillGroup,
} from '@/types';

export const CANDIDATE_INFO = {
    name: 'Divya Shrestha',
    initials: 'DS',
    title: 'Divya Shrestha — Full-Stack Web Developer',
    description:
        "Full-Stack Web Developer with 7+ years' commercial experience in PHP (Laravel), Ruby on Rails, React.js, MySQL, PostgreSQL, and AWS. Based in London, UK.",
    availabilityBadge:
        'Available Immediately · Hybrid / Full-Time in London · Eligible to Work in the UK',
    email: 'hello@divyashrestha.com.np',
    phone: '07352 130934',
    phoneHref: 'tel:+447352130934',
    location: 'London, UK',
    workEligibility: 'Eligible to work in the UK',
    availabilitySummary: 'Available immediately · Hybrid / Full-time',
    languages: 'English (Fluent), Nepali (Native), Hindi (Fluent)',
    cvUrl: '/CV%20skytechnologies.pdf',
    githubUrl: 'https://github.com/divyashrestha',
    linkedinUrl: 'https://linkedin.com/in/divyashrestha47',
};

export const METRICS: MetricItem[] = [
    { value: '7+ yrs', label: 'Commercial full-stack web experience' },
    { value: '10+', label: 'Full-stack production apps built & maintained' },
    { value: '40%', label: 'Performance gain across 6 modernised legacy apps' },
    { value: '40%', label: 'CI/CD pipeline efficiency improvement' },
];

export const EXPERIENCE: ExperienceItem[] = [
    {
        period: 'Nov 2025 – Present',
        location: 'Northolt, UK',
        role: "Crew Member (Part-Time) · McDonald's",
        bullets: [
            'Maintained operational standards and reliability in a fast-paced UK team environment while completing postgraduate study.',
        ],
    },
    {
        period: 'May 2025 – Aug 2025',
        location: 'Kathmandu, Nepal',
        role: 'Principal Software Engineer · Codemantras Pvt Ltd',
        bullets: [
            'Delivered 3 software releases, 100% on time, across the full development lifecycle.',
            'Improved CI/CD pipeline efficiency by 40%.',
            'Debugged and resolved production issues; worked closely with QA on software quality.',
        ],
    },
    {
        period: 'Jun 2020 – Feb 2025',
        location: 'Kathmandu, Nepal',
        role: 'Software Engineer → Senior Software Engineer · Namespace Inc.',
        bullets: [
            'Built and maintained 10+ full-stack production applications: PHP (Laravel) and Ruby on Rails backends with React.js frontends.',
            'Modernised 6 legacy applications, improving performance by 40%.',
            'Built REST APIs; designed and optimised MySQL and PostgreSQL databases.',
            'Investigated and fixed production bugs; supported and mentored junior developers.',
        ],
    },
    {
        period: 'Jul 2019 – Jun 2020',
        location: 'Biratnagar, Nepal',
        role: 'PHP Developer · Deltatech Pvt. Ltd.',
        bullets: [
            'Developed backend applications in PHP (Laravel) and MySQL.',
            'Converted legacy applications into SaaS platforms.',
        ],
    },
    {
        period: 'Feb 2018 – May 2019',
        location: 'Bengaluru, India',
        role: 'Web Developer · Aiyo Labs Pvt. Ltd.',
        bullets: [
            'Built PHP Laravel applications with secure payment gateway integration.',
            'Optimised MySQL databases and application performance.',
        ],
    },
];

export const EDUCATION: EducationItem[] = [
    {
        period: '2025 – 2026 · London, UK',
        degree: 'MSc International Project Management',
        institution: 'York St John University',
        note: 'Merit',
        highlight: true,
    },
    {
        period: '2015 – 2018 · India',
        degree: 'Master of Computer Applications',
        institution: 'Visvesvaraya Technological University',
        note: 'First Class with Distinction',
        highlight: false,
    },
    {
        period: '2009 – 2014 · Nepal',
        degree: 'Bachelor of Computer Applications',
        institution: 'Purbanchal University',
        highlight: false,
    },
];

export const SKILL_GROUPS: SkillGroup[] = [
    {
        title: 'Languages & Frameworks',
        items: [
            'PHP (OOP)',
            'Laravel',
            'React.js',
            'Ruby on Rails',
            'JavaScript',
        ],
    },
    {
        title: 'Databases',
        items: ['MySQL', 'PostgreSQL', 'MariaDB'],
    },
    {
        title: 'Cloud & Tools',
        items: ['AWS', 'Git', 'GitHub', 'REST APIs & JSON', 'CI/CD'],
    },
    {
        title: 'Practices',
        items: ['Debugging & Testing', 'Agile/Scrum', 'Code Review'],
    },
];

export const PROJECT_FILTERS: { key: ProjectFilterKey; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'full-stack', label: 'Full-Stack Apps' },
    { key: 'modernisation', label: 'Modernisation & SaaS' },
    { key: 'apis-cloud', label: 'APIs, Payments & AWS' },
];

export const PROJECTS: ProjectItem[] = [
    {
        id: 'fullstack-apps',
        categoryLabel: 'Full-Stack Production Apps',
        categories: ['full-stack', 'apis-cloud'],
        title: '[Add Specific App Name]',
        summary:
            'End-to-end web application built with PHP (Laravel) or Ruby on Rails and React.js, backed by MySQL/PostgreSQL and deployed on AWS.',
        stack: ['Laravel', 'Ruby on Rails', 'React.js', 'AWS'],
        primaryHref: '#contact',
        primaryLabel: '[Add Live Demo / Case Study Link]',
        repoHref: 'https://github.com/divyashrestha',
        placeholderLabel: '[Project 1 screenshot · 16:10]',
    },
    {
        id: 'modernisation-saas',
        categoryLabel: 'Legacy Modernisation & SaaS',
        categories: ['modernisation', 'full-stack'],
        title: '[Add Modernised / SaaS Platform Name]',
        summary:
            'Modernised legacy systems with 40% performance improvements and converted legacy applications into scalable SaaS platforms using PHP, Laravel, and optimised databases.',
        stack: ['PHP', 'Laravel', 'MySQL', 'PostgreSQL'],
        primaryHref: '#contact',
        primaryLabel: '[Add Live Demo / Case Study Link]',
        repoHref: 'https://github.com/divyashrestha',
        placeholderLabel: '[Project 2 screenshot · 16:10]',
    },
    {
        id: 'apis-payments',
        categoryLabel: 'REST APIs & Payment Integration',
        categories: ['apis-cloud'],
        title: '[Add API / Payment Project Name]',
        summary:
            'Designed REST APIs and JSON integrations alongside secure payment gateways, automated CI/CD workflows, and database query optimisation.',
        stack: ['REST APIs', 'Laravel', 'CI/CD', 'MySQL'],
        primaryHref: '#contact',
        primaryLabel: '[Add Live Demo / Case Study Link]',
        repoHref: 'https://github.com/divyashrestha',
        placeholderLabel: '[Project 3 screenshot · 16:10]',
    },
];
