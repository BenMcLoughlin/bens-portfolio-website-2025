import client from './contentful';
import { PersonalInformationEntry, PersonalInformationSkeleton } from '../types/contentful';

export async function getPersonalInfo(): Promise<PersonalInformationEntry | null> {
    try {
        const entries = await client.getEntries<PersonalInformationSkeleton>({
            content_type: 'personalInformation',
            limit: 1
        });

        if (entries.items.length > 0) {
            return entries.items[0];
        }

        return null;
    } catch (error) {
        console.error('Error fetching personal information:', error);
        return null;
    }
}

export function extractPersonalInfo(entry: PersonalInformationEntry) {
    // Cast fields to any to avoid Contentful SDK localization type complexity
    const fields = entry.fields as any;

    return {
        firstName: (fields.firstName as string) || '',
        lastName: (fields.lastName as string) || '',
        name: `${(fields.firstName as string) || ''} ${(fields.lastName as string) || ''}`.trim(),
        title: (fields.title as string) || '',
        subtitle: (fields.subtitle as string) || '',
        residence: (fields.residence as string) || '',
        city: (fields.city as string) || '',
        birthDate: (fields.birthDate as string) || '1988-07-01',
        email: (fields.email as string) || '',
        phone: (fields.phone as string) || '',
        address: (fields.address as string) || '',
        avatar: fields.avatar?.fields?.file?.url ? `https:${fields.avatar.fields.file.url}` : '/images/face-1.jpg',
        bannerImage: fields.bannerImage?.fields?.file?.url
            ? `https:${fields.bannerImage.fields.file.url}`
            : '/images/face-2.png',
        typingTexts: (fields.typingTexts as string[]) || [],
        bannerTitle: (fields.bannerTitle as string) || '',
        bannerSubtitle: (fields.bannerSubtitle as string) || '',
        cvDownloadUrl: fields.cvFile?.fields?.file?.url ? `https:${fields.cvFile.fields.file.url}` : '/files/cv.txt'
    };
}

export type ExtractedPersonalInfo = ReturnType<typeof extractPersonalInfo>;
