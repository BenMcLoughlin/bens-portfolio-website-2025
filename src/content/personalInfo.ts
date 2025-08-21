export interface PersonalInfo {
    name: string;
    title: string;
    subtitle: string;
    residence: string;
    city: string;
    age: number;
    avatar: string;
    bannerImage: string;
    typingTexts: string[];
    bannerTitle: string;
    bannerSubtitle: string;
    cvDownloadUrl: string;
}

export const personalInfo: PersonalInfo = {
    name: 'Ben McLoughlin',
    title: 'Full Stack Developer',
    subtitle: '',
    residence: 'Canada',
    city: 'Kelowna',
    age: 26,
    avatar: '/images/face-1.jpg',
    bannerImage: '/images/face-2.png',
    typingTexts: [
        'IOS and Android applications.',
        'Dev Ops processes.',
        'Rest API backends.',
        'Anything with Node.js.'
    ],
    bannerTitle: 'An App can look good.',
    bannerSubtitle: 'But code speaks for itself.',
    cvDownloadUrl: '/files/cv.txt'
};

export interface SocialLink {
    id: number;
    name: string;
    url: string;
    icon: string;
}

export const socialLinks: SocialLink[] = [
    { id: 1, name: 'LinkedIn', url: '#', icon: 'linkedin' },
    { id: 2, name: 'GitHub', url: '#', icon: 'github' },
    { id: 3, name: 'Twitter', url: '#', icon: 'twitter' },
    { id: 4, name: 'Instagram', url: '#', icon: 'instagram' },
    { id: 5, name: 'Facebook', url: '#', icon: 'facebook' }
];

export interface Stat {
    value: number;
    suffix: string;
    label: string;
}

export const stats: Stat[] = [
    { value: 10, suffix: '+', label: 'Years Experience' },
    { value: 143, suffix: '', label: 'Completed Projects' },
    { value: 114, suffix: '', label: 'Happy Customers' },
    { value: 20, suffix: '+', label: 'Honors and Awards' }
];
