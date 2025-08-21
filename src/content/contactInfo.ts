export interface ContactInfo {
    title: string;
    items: Array<{
        label: string;
        value: string;
    }>;
}

export const contactInfo: ContactInfo[] = [
    {
        title: 'Location',
        items: [
            { label: 'Country:', value: 'Canada' },
            { label: 'City:', value: 'Kelowna' },
            { label: 'Street:', value: '20 Dellbank Rd' }
        ]
    },
    {
        title: 'Contact',
        items: [
            { label: 'Email:', value: 'carter.inbox@mail.com' },
            { label: 'Telegram:', value: '@arter' },
            { label: 'Skype:', value: 'Arter' }
        ]
    },
    {
        title: 'Phone',
        items: [
            { label: 'Support service:', value: '+78 (098) 333 11 22' },
            { label: 'Office:', value: '+78 (098) 326 11 22' },
            { label: 'Personal:', value: '+78 (077) 114 26 53' }
        ]
    }
];
