export interface DeveloperSkill {
    name: string;
    value: number;
}

export const developerSkills: DeveloperSkill[] = [
    { name: 'Front End', value: 90 },
    { name: 'Backend ', value: 95 },
    { name: 'Dev Ops', value: 75 }
];

export interface HardSkill {
    name: string;
    value: number;
}

export const hardSkills: HardSkill[] = [
    { name: 'HTML', value: 90 },
    { name: 'CSS', value: 85 },
    { name: 'JavaScript', value: 80 },
    { name: 'PHP', value: 70 },
    { name: 'WordPress', value: 85 }
];

export const knowledgeList: string[] = [
    'Bootstrap, Materialize',
    'Stylus, Sass, Less',
    'Gulp, Webpack, Grunt',
    'GIT knowledge'
];
