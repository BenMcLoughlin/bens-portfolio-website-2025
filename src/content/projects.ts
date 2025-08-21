export interface Project {
    id: number;
    title: string;
    description: string;
    category: string;
    thumbnail: string;
    fullImage: string;
}

export const projects: Project[] = [
    {
        id: 1,
        title: 'E-Commerce Platform',
        description:
            'Modern e-commerce solution with React and Node.js. Features include shopping cart, payment integration, and admin dashboard.',
        category: 'webTemplates',
        thumbnail: '/images/works/thumbnail/1.jpg',
        fullImage: '/images/works/original-size/1.jpg'
    },
    {
        id: 2,
        title: 'Brand Identity Design',
        description:
            'Complete brand identity package including logo design, color palette, and brand guidelines for a tech startup.',
        category: 'logos',
        thumbnail: '/images/works/thumbnail/2.jpg',
        fullImage: '/images/works/original-size/2.jpg'
    },
    {
        id: 3,
        title: 'Digital Illustration',
        description:
            'Custom digital artwork created for marketing campaigns. Hand-drawn illustrations with modern digital techniques.',
        category: 'drawings',
        thumbnail: '/images/works/thumbnail/3.jpg',
        fullImage: '/images/works/original-size/3.jpg'
    },
    {
        id: 4,
        title: 'Mobile App UI Kit',
        description:
            'Comprehensive UI kit for mobile applications. Includes buttons, forms, navigation, and interactive elements.',
        category: 'ui',
        thumbnail: '/images/works/thumbnail/4.jpg',
        fullImage: '/images/works/original-size/4.jpg'
    },
    {
        id: 5,
        title: 'Portfolio Website',
        description:
            'Responsive portfolio website built with Next.js and TypeScript. Features smooth animations and modern design.',
        category: 'webTemplates',
        thumbnail: '/images/works/thumbnail/5.jpg',
        fullImage: '/images/works/original-size/5.jpg'
    },
    {
        id: 6,
        title: 'Corporate Logo',
        description:
            'Professional logo design for a financial services company. Clean, trustworthy, and memorable brand mark.',
        category: 'logos',
        thumbnail: '/images/works/thumbnail/6.jpg',
        fullImage: '/images/works/original-size/6.jpg'
    },
    {
        id: 7,
        title: 'Character Design',
        description:
            'Original character designs for animated series. Unique personalities brought to life through detailed artwork.',
        category: 'drawings',
        thumbnail: '/images/works/thumbnail/7.jpg',
        fullImage: '/images/works/original-size/7.jpg'
    },
    {
        id: 8,
        title: 'Dashboard Interface',
        description:
            'Clean and intuitive dashboard design for data visualization. User-friendly interface with advanced analytics.',
        category: 'ui',
        thumbnail: '/images/works/thumbnail/8.jpg',
        fullImage: '/images/works/original-size/8.jpg'
    }
];

export interface ProjectCategory {
    key: string;
    label: string;
}

export const projectCategories: ProjectCategory[] = [
    { key: 'all', label: 'All Categories' },
    { key: 'webTemplates', label: 'Web Templates' },
    { key: 'logos', label: 'Logos' },
    { key: 'drawings', label: 'Drawings' },
    { key: 'ui', label: 'UI Elements' }
];
