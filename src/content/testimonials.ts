export interface Testimonial {
    name: string;
    role: string;
    text: string;
    rating: number;
    avatar: string;
}

export const testimonials: Testimonial[] = [
    {
        name: 'Paul Trueman',
        role: 'Template author',
        text: "Working with Artur has been a pleasure. Better yet - I alerted them of a minor issue before going to sleep. The issue was fixed the next morning. I couldn't ask for better support. Thank you Artur! This is easily a 5 star freelancer.",
        rating: 5,
        avatar: '/images/testimonials/face-1.jpg'
    },
    {
        name: 'Paul Trueman',
        role: 'Template author',
        text: "Working with Artur has been a pleasure. Better yet - I alerted them of a minor issue before going to sleep. The issue was fixed the next morning. I couldn't ask for better support. Thank you Artur! This is easily a 5 star freelancer.",
        rating: 4,
        avatar: '/images/testimonials/face-2.jpg'
    }
];
