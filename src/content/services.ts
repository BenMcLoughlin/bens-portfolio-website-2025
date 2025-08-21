export interface Service {
    title: string;
    description: string;
}

export const services: Service[] = [
    {
        title: 'Web Development',
        description: 'Modern and mobile-ready website that will help you reach all of your marketing goals.'
    },
    {
        title: 'UI/UX Design',
        description: 'Beautiful and intuitive interfaces that help users achieve their goals effectively.'
    },
    {
        title: 'Sound Design',
        description: 'Innovative sound solutions that enhance user experience and engagement.'
    },
    {
        title: 'Game Design',
        description: 'Creative and engaging game experiences that captivate and entertain users.'
    },
    {
        title: 'Advertising',
        description: 'Strategic advertising solutions that effectively promote your brand and products.'
    }
];

export interface PricePlan {
    title: string;
    price: string;
    suffix: string;
    features: string[];
    availableFeatures: number;
    popular?: boolean;
    note?: string;
}

export const pricePlans: PricePlan[] = [
    {
        title: 'Starter Price',
        price: 'FREE',
        suffix: '*',
        features: ['Ui Design', 'Web Development', 'Logo design', 'SEO optimization', 'Wordpress integration'],
        availableFeatures: 2,
        note: '*Free only when ordering paid services'
    },
    {
        title: 'Hourly payment',
        price: '$29',
        suffix: 'h',
        features: ['Ui Design', 'Web Development', 'Logo design', 'SEO optimization', 'Wordpress integration'],
        availableFeatures: 3,
        popular: true
    },
    {
        title: 'Full time',
        price: '$2999',
        suffix: 'm',
        features: ['Ui Design', 'Web Development', 'Logo design', 'SEO optimization', 'Wordpress integration'],
        availableFeatures: 5
    }
];
