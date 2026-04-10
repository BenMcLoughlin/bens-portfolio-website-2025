import { Entry, Asset, EntrySkeletonType } from 'contentful';

export interface PersonalInformationSkeleton extends EntrySkeletonType {
    contentTypeId: 'personalInformation';
    fields: {
        firstName: string;
        lastName: string;
        title: string;
        subtitle?: string;
        residence: string;
        city: string;
        birthDate: string;
        email?: string;
        phone?: string;
        address?: string;
        avatar?: Asset;
        bannerImage?: Asset;
        typingTexts: string[];
        bannerTitle: string;
        bannerSubtitle: string;
        cvFile?: Asset;
    };
}

export type PersonalInformationEntry = Entry<PersonalInformationSkeleton>;
