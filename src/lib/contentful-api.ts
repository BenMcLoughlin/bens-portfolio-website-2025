import client from './contentful';
import {
    PersonalInformationEntry,
    PersonalInformationSkeleton,
    SocialLinkEntry,
    SocialLinkSkeleton,
    WorkExperienceEntry,
    WorkExperienceSkeleton,
    EducationEntry,
    EducationSkeleton,
    SkillEntry,
    SkillSkeleton,
    ProjectEntry,
    ProjectSkeleton
} from '../types/contentful';
import type { Asset, Entry, EntrySkeletonType } from 'contentful';

function assetUrl(asset: Asset | undefined | null, fallback: string): string {
    if (!asset) return fallback;
    const url = (asset as Asset).fields?.file?.url;
    return url ? `https:${url}` : fallback;
}

async function fetchEntries<S extends EntrySkeletonType>(contentType: string): Promise<Entry<S>[]> {
    try {
        const entries = await client.getEntries<S>({
            content_type: contentType,
            order: ['fields.order'] as any // eslint-disable-line @typescript-eslint/no-explicit-any
        });
        return entries.items;
    } catch {
        console.error(`Error fetching ${contentType}`);
        return [];
    }
}

export async function getPersonalInfo(): Promise<PersonalInformationEntry | null> {
    try {
        const entries = await client.getEntries<PersonalInformationSkeleton>({
            content_type: 'personalInformation',
            limit: 1
        });
        return entries.items[0] ?? null;
    } catch (error) {
        console.error('Error fetching personal information:', error);
        return null;
    }
}

export function extractPersonalInfo(entry: PersonalInformationEntry) {
    const f = entry.fields;
    const firstName = String(f.firstName ?? '');
    const lastName = String(f.lastName ?? '');
    return {
        firstName,
        lastName,
        name: `${firstName} ${lastName}`.trim(),
        title: String(f.title ?? ''),
        subtitle: String(f.subtitle ?? ''),
        residence: String(f.residence ?? ''),
        city: String(f.city ?? ''),
        birthDate: String(f.birthDate ?? '1988-07-01'),
        email: String(f.email ?? ''),
        phone: String(f.phone ?? ''),
        address: String(f.address ?? ''),
        avatar: assetUrl(f.avatar as Asset | undefined, '/images/face-1.jpg'),
        bannerImage: assetUrl(f.bannerImage as Asset | undefined, '/images/face-2.png'),
        typingTexts: (f.typingTexts as unknown as string[]) ?? [],
        bannerTitle: String(f.bannerTitle ?? ''),
        bannerSubtitle: String(f.bannerSubtitle ?? ''),
        cvDownloadUrl: assetUrl(f.cvFile as Asset | undefined, '/files/cv.txt')
    };
}

export type ExtractedPersonalInfo = ReturnType<typeof extractPersonalInfo>;

export const getSocialLinks = () => fetchEntries<SocialLinkSkeleton>('socialLink');

export function extractSocialLink(entry: SocialLinkEntry) {
    const f = entry.fields;
    return {
        id: entry.sys.id,
        name: String(f.name ?? ''),
        url: String(f.url ?? '#'),
        icon: String(f.icon ?? ''),
        order: Number(f.order ?? 0)
    };
}

export type ExtractedSocialLink = ReturnType<typeof extractSocialLink>;

export const getWorkExperience = () => fetchEntries<WorkExperienceSkeleton>('workExperience');

function formatDateRange(startDate: string, endDate?: string, isCurrent?: boolean): string {
    const toYear = (d: string) => new Date(d).getFullYear().toString();
    const start = toYear(startDate);
    const end = isCurrent ? 'Present' : endDate ? toYear(endDate) : 'Present';
    return `${start} - ${end}`;
}

export function extractWorkExperience(entry: WorkExperienceEntry) {
    const f = entry.fields;
    return {
        id: entry.sys.id,
        company: String(f.company ?? ''),
        role: String(f.role ?? ''),
        year: formatDateRange(String(f.startDate), f.endDate ? String(f.endDate) : undefined, Boolean(f.isCurrent)),
        location: String(f.location ?? ''),
        description: f.description ?? null,
        technologies: (f.technologies as unknown as string[]) ?? [],
        isCurrent: Boolean(f.isCurrent),
        order: Number(f.order ?? 0)
    };
}

export type ExtractedWorkExperience = ReturnType<typeof extractWorkExperience>;

export const getEducation = () => fetchEntries<EducationSkeleton>('education');

export function extractEducation(entry: EducationEntry) {
    const f = entry.fields;
    return {
        id: entry.sys.id,
        institution: String(f.institution ?? ''),
        degree: String(f.degree ?? ''),
        year: formatDateRange(String(f.startDate), f.endDate ? String(f.endDate) : undefined),
        description: f.description ?? null,
        order: Number(f.order ?? 0)
    };
}

export type ExtractedEducation = ReturnType<typeof extractEducation>;

export const getSkills = () => fetchEntries<SkillSkeleton>('skill');

export function extractSkill(entry: SkillEntry) {
    const f = entry.fields;
    return {
        id: entry.sys.id,
        name: String(f.name ?? ''),
        category: String(f.category ?? ''),
        value: Number(f.value ?? 0),
        order: Number(f.order ?? 0)
    };
}

export type ExtractedSkill = ReturnType<typeof extractSkill>;

export async function getProjects(): Promise<ProjectEntry[]> {
    try {
        const entries = await client.getEntries<ProjectSkeleton>({
            content_type: 'project',
            order: ['fields.order'] as any, // eslint-disable-line @typescript-eslint/no-explicit-any
            include: 2 // resolves linked Assets (thumbnail, primaryScreenshot, screenshots)
        });
        return entries.items as ProjectEntry[];
    } catch (error) {
        console.error('Error fetching projects:', error);
        return [];
    }
}

export async function getProjectBySlug(slug: string): Promise<ProjectEntry | null> {
    try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const query: any = {
            content_type: 'project',
            'fields.slug': slug,
            limit: 1,
            include: 2 // resolves linked Assets (primaryScreenshot, screenshots)
        };
        const entries = await client.getEntries<ProjectSkeleton>(query);
        return (entries.items[0] as ProjectEntry) ?? null;
    } catch (error) {
        console.error('Error fetching project by slug:', error);
        return null;
    }
}

export function extractProject(entry: ProjectEntry) {
    const f = entry.fields;
    const screenshotAssets = (f.screenshots as unknown as Asset[]) ?? [];
    return {
        id: entry.sys.id,
        title: String(f.title ?? ''),
        slug: String(f.slug ?? ''),
        category: String(f.category ?? ''),
        description: f.description ?? null,
        shortDescription: String(f.shortDescription ?? ''),
        thumbnail: assetUrl(f.thumbnail as Asset | undefined, ''),
        primaryScreenshot: assetUrl(f.primaryScreenshot as Asset | undefined, ''),
        screenshots: screenshotAssets.map((a) => assetUrl(a, '')).filter(Boolean),
        technologies: (f.technologies as unknown as string[]) ?? [],
        liveUrl: String(f.liveUrl ?? ''),
        repoUrl: String(f.repoUrl ?? ''),
        featured: Boolean(f.featured),
        order: Number(f.order ?? 0)
    };
}

export type ExtractedProject = ReturnType<typeof extractProject>;

// ---------------------------------------------------------------------------
// Rich Text utilities
// ---------------------------------------------------------------------------

export function extractRichTextParagraphs(richText: unknown): string[] {
    if (!richText || typeof richText !== 'object') return [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rt = richText as any;
    if (!Array.isArray(rt.content)) return [];
    return rt.content
        .filter((node: { nodeType: string }) => node.nodeType === 'paragraph')
        .map((node: { content: { nodeType: string; value: string }[] }) =>
            node.content
                .filter((inline) => inline.nodeType === 'text')
                .map((inline) => inline.value)
                .join('')
        )
        .filter((text: string) => text.length > 0);
}

// Placeholder types for sections not in Contentful (Stats, Services, Testimonials)
// These sections may be removed from the site in the future.

export interface ExtractedStat {
    id: string;
    label: string;
    value: number;
    suffix: string;
    order: number;
}

export interface ExtractedService {
    id: string;
    title: string;
    description: string;
    order: number;
}

export interface ExtractedTestimonial {
    id: string;
    name: string;
    role: string;
    text: string;
    rating: number;
    avatar: string;
    order: number;
}
