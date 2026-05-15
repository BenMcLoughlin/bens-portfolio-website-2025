// Placeholder data for home page sections not yet in Contentful (Stats, Services, Testimonials).
// These sections may be removed from the site in the future.

import type { ExtractedStat, ExtractedService, ExtractedTestimonial } from '@/lib/contentful-api';

export const PLACEHOLDER_STATS: ExtractedStat[] = [
    { id: 'stat-1', label: 'Years of experience', value: 8, suffix: '', order: 1 },
    { id: 'stat-2', label: 'Projects completed', value: 40, suffix: '+', order: 2 },
    { id: 'stat-3', label: 'Happy clients', value: 25, suffix: '+', order: 3 },
    { id: 'stat-4', label: 'Awards won', value: 3, suffix: '', order: 4 }
];

export const PLACEHOLDER_SERVICES: ExtractedService[] = [
    {
        id: 'svc-1',
        title: 'Web Development',
        description: 'Building fast, modern web applications with React, Next.js and TypeScript.',
        order: 1
    },
    {
        id: 'svc-2',
        title: 'API & Backend',
        description: 'Designing and building scalable REST and GraphQL APIs with Node.js.',
        order: 2
    },
    {
        id: 'svc-3',
        title: 'UI / UX Design',
        description: 'Crafting clean, accessible interfaces that delight users across all devices.',
        order: 3
    }
];

export const PLACEHOLDER_TESTIMONIALS: ExtractedTestimonial[] = [
    {
        id: 'test-1',
        name: 'Sarah Johnson',
        role: 'Product Manager',
        text: 'Ben delivered exceptional work on our platform. His attention to detail and proactive communication made the project a success.',
        rating: 5,
        avatar: '/images/testimonials/face-1.jpg',
        order: 1
    },
    {
        id: 'test-2',
        name: 'Michael Chen',
        role: 'CTO, StartupXYZ',
        text: 'Outstanding technical skills and a real team player. Ben consistently went above and beyond to solve complex problems.',
        rating: 5,
        avatar: '/images/testimonials/face-2.jpg',
        order: 2
    },
    {
        id: 'test-3',
        name: 'Emma Williams',
        role: 'Design Lead',
        text: 'A pleasure to work with. Ben translated our designs into pixel-perfect, performant code with great speed.',
        rating: 5,
        avatar: '/images/testimonials/face-3.jpg',
        order: 3
    }
];
