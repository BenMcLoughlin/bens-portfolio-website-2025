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
    const avatar = entry.fields.avatar as any;
    const bannerImage = entry.fields.bannerImage as any;
    const cvFile = entry.fields.cvFile as any;

    return {
        firstName: entry.fields.firstName || '',
        lastName: entry.fields.lastName || '',
        name: `${entry.fields.firstName || ''} ${entry.fields.lastName || ''}`.trim(),
        title: entry.fields.title || '',
        subtitle: entry.fields.subtitle || '',
        residence: entry.fields.residence || '',
        city: entry.fields.city || '',
        birthYear: entry.fields.birthYear || '1988', // Default to 1988 if not provided
        avatar: avatar?.fields?.file?.url ? `https:${avatar.fields.file.url}` : '/images/face-1.jpg',
        bannerImage: bannerImage?.fields?.file?.url ? `https:${bannerImage.fields.file.url}` : '/images/face-2.png',
        typingTexts: entry.fields.typingTexts || [],
        bannerTitle: entry.fields.bannerTitle || '',
        bannerSubtitle: entry.fields.bannerSubtitle || '',
        cvDownloadUrl: cvFile?.fields?.file?.url ? `https:${cvFile.fields.file.url}` : '/files/cv.txt'
    };
}
