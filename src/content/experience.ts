export interface WorkExperience {
    year: string;
    title: string;
    company: string;
    description: string;
}

export const workHistory: WorkExperience[] = [
    {
        year: '2023 - Present',
        title: 'Senior Frontend Developer',
        company: 'Tech Corp',
        description: 'Led the development of multiple high-impact web applications using React and Next.js.'
    },
    {
        year: '2020 - 2023',
        title: 'Frontend Developer',
        company: 'Digital Solutions Inc',
        description: 'Developed and maintained various client-facing web applications.'
    },
    {
        year: '2018 - 2020',
        title: 'Junior Developer',
        company: 'Web Studio',
        description: 'Started my journey in web development, working on various frontend projects.'
    }
];

export interface Education {
    year: string;
    title: string;
    institution: string;
    description: string;
}

export const education: Education[] = [
    {
        year: '2014 - 2018',
        title: 'Bachelor of Computer Science',
        institution: 'University of Technology',
        description: 'Studied computer science with a focus on web technologies and software engineering.'
    },
    {
        year: '2012 - 2014',
        title: 'Associate Degree in Web Development',
        institution: 'Community College',
        description: 'Completed foundational studies in web development and design.'
    }
];
