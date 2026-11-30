// resources/js/types/home.ts
export type ProjectFilterKey =
    | 'all'
    | 'full-stack'
    | 'modernisation'
    | 'apis-cloud';

export type MetricItem = {
    value: string;
    label: string;
};

export type ExperienceItem = {
    period: string;
    location: string;
    role: string;
    bullets: string[];
};

export type EducationItem = {
    period: string;
    degree: string;
    institution: string;
    note?: string;
    highlight?: boolean;
};

export type SkillGroup = {
    title: string;
    items: string[];
};

export type ProjectItem = {
    id: string;
    categoryLabel: string;
    categories: Exclude<ProjectFilterKey, 'all'>[];
    title: string;
    summary: string;
    stack: string[];
    primaryHref: string;
    primaryLabel: string;
    repoHref: string;
    placeholderLabel: string;
};
