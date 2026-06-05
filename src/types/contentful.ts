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

export interface SocialLinkSkeleton extends EntrySkeletonType {
    contentTypeId: 'socialLink';
    fields: {
        name: string;
        url: string;
        icon: string;
        order?: number;
    };
}

export type SocialLinkEntry = Entry<SocialLinkSkeleton>;

export interface WorkExperienceSkeleton extends EntrySkeletonType {
    contentTypeId: 'workExperience';
    fields: {
        company: string;
        role: string;
        startDate: string;
        endDate?: string;
        isCurrent?: boolean;
        location?: string;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        description: any;
        technologies?: string[];
        order: number;
    };
}

export type WorkExperienceEntry = Entry<WorkExperienceSkeleton>;

export interface EducationSkeleton extends EntrySkeletonType {
    contentTypeId: 'education';
    fields: {
        institution: string;
        degree: string;
        startDate: string;
        endDate?: string;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        description?: any;
        order: number;
    };
}

export type EducationEntry = Entry<EducationSkeleton>;

export interface SkillSkeleton extends EntrySkeletonType {
    contentTypeId: 'skill';
    fields: {
        name: string;
        category: 'circular' | 'linear' | 'knowledge';
        value?: number;
        order?: number;
    };
}

export type SkillEntry = Entry<SkillSkeleton>;

export interface ProjectSkeleton extends EntrySkeletonType {
    contentTypeId: 'project';
    fields: {
        title: string;
        slug: string;
        category: string;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        description: any;
        shortDescription?: string;
        thumbnail?: Asset;
        primaryScreenshot?: Asset;
        screenshots?: Asset[];
        technologies?: string[];
        liveUrl?: string;
        repoUrl?: string;
        featured?: boolean;
        order?: number;
    };
}

export type ProjectEntry = Entry<ProjectSkeleton>;
