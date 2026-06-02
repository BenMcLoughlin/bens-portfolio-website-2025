'use client';

import React, { useState } from 'react';
import { Box, Chip, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LaunchIcon from '@mui/icons-material/Launch';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Image from 'next/image';
import Link from 'next/link';
import Text from '@/components/shared/Text';
import { PageFooter } from '@/components/shared/PageFooter';
import { ExtractedProject } from '@/lib/contentful-api';
import { colors } from '@/styles/theme';

// ---------------------------------------------------------------------------
// Utility — extract plain text paragraphs from Contentful minimal RichText
// ---------------------------------------------------------------------------
function extractDescriptionParagraphs(richText: unknown): string[] {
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

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------
interface ProjectDetailClientProps {
    project: ExtractedProject;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function ProjectDetailClient({ project }: ProjectDetailClientProps) {
    const paragraphs = extractDescriptionParagraphs(project.description);

    // Build the screenshots array: prefer `screenshots`, fall back to primaryScreenshot, then thumbnail
    const allImages: string[] =
        project.screenshots.length > 0
            ? project.screenshots
            : project.primaryScreenshot
              ? [project.primaryScreenshot]
              : [project.thumbnail];

    const [activeIndex, setActiveIndex] = useState(0);

    const prev = () => setActiveIndex((i) => (i === 0 ? allImages.length - 1 : i - 1));
    const next = () => setActiveIndex((i) => (i === allImages.length - 1 ? 0 : i + 1));

    return (
        <Box>
            {/* ── Section header ─────────────────────────────────────── */}
            <SectionHeader>
                <Text.HeadingSection>{project.title}</Text.HeadingSection>
                <Chip
                    label={project.category}
                    size="small"
                    sx={{
                        fontSize: '11px',
                        letterSpacing: '1px',
                        textTransform: 'uppercase',
                        fontWeight: 600,
                        color: colors.primary,
                        backgroundColor: 'transparent',
                        border: `1px solid ${colors.primary}`,
                        borderRadius: '4px'
                    }}
                />
            </SectionHeader>

            {/* ── Screenshot carousel ────────────────────────────────── */}
            <CarouselContainer>
                <CarouselFrame>
                    <Image
                        key={activeIndex}
                        src={allImages[activeIndex]}
                        alt={`${project.title} screenshot ${activeIndex + 1}`}
                        fill
                        style={{ objectFit: 'contain' }}
                        priority={activeIndex === 0}
                    />

                    {allImages.length > 1 && (
                        <>
                            <NavButton side="left" onClick={prev} aria-label="Previous screenshot">
                                <ChevronLeftIcon />
                            </NavButton>
                            <NavButton side="right" onClick={next} aria-label="Next screenshot">
                                <ChevronRightIcon />
                            </NavButton>
                        </>
                    )}
                </CarouselFrame>

                {/* Dot indicators */}
                {allImages.length > 1 && (
                    <DotsRow>
                        {allImages.map((_, i) => (
                            <Dot key={i} active={i === activeIndex} onClick={() => setActiveIndex(i)} />
                        ))}
                    </DotsRow>
                )}
            </CarouselContainer>

            {/* ── Description + Metadata ─────────────────────────────── */}
            <DetailsRow>
                {/* Description card */}
                <DescriptionCard>
                    <Text.HeadingCard sx={{ mb: 2 }}>Description</Text.HeadingCard>

                    {paragraphs.length > 0 ? (
                        paragraphs.map((p, i) => (
                            <Text.BodyMedium key={i} sx={{ mb: 1.5 }}>
                                {p}
                            </Text.BodyMedium>
                        ))
                    ) : (
                        <Text.BodyMedium sx={{ color: colors.secondaryText }}>
                            No description available.
                        </Text.BodyMedium>
                    )}

                    {project.liveUrl && (
                        <Button
                            component="a"
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            startIcon={<LaunchIcon />}
                            sx={{
                                mt: 3,
                                fontSize: '11px',
                                letterSpacing: '1.5px',
                                textTransform: 'uppercase',
                                fontWeight: 600,
                                color: colors.primary,
                                border: `1px solid ${colors.primary}`,
                                borderRadius: '4px',
                                px: 2,
                                py: 0.75,
                                '&:hover': { backgroundColor: `${colors.primary}15` }
                            }}>
                            Visit Live Site
                        </Button>
                    )}
                </DescriptionCard>

                {/* Metadata card */}
                <MetaCard>
                    <Text.HeadingCard sx={{ mb: 2 }}>Project Info</Text.HeadingCard>
                    <MetaList>
                        <MetaItem>
                            <MetaLabel>Category</MetaLabel>
                            <MetaValue>{project.category || '—'}</MetaValue>
                        </MetaItem>

                        {project.technologies.length > 0 && (
                            <MetaItem>
                                <MetaLabel>Technologies</MetaLabel>
                                <MetaValue>{project.technologies.join(', ')}</MetaValue>
                            </MetaItem>
                        )}

                        {project.liveUrl && (
                            <MetaItem>
                                <MetaLabel>Live URL</MetaLabel>
                                <MetaValue>
                                    <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{ color: colors.primary, textDecoration: 'none' }}>
                                        View site ↗
                                    </a>
                                </MetaValue>
                            </MetaItem>
                        )}

                        {project.repoUrl && (
                            <MetaItem>
                                <MetaLabel>Repository</MetaLabel>
                                <MetaValue>
                                    <a
                                        href={project.repoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{ color: colors.primary, textDecoration: 'none' }}>
                                        View repo ↗
                                    </a>
                                </MetaValue>
                            </MetaItem>
                        )}
                    </MetaList>
                </MetaCard>
            </DetailsRow>

            {/* ── Back link ──────────────────────────────────────────── */}
            <BackLink href="/projects">
                <ArrowBackIcon sx={{ fontSize: 14, mr: 0.75 }} />
                Back to Projects
            </BackLink>

            <PageFooter />
        </Box>
    );
}

// ---------------------------------------------------------------------------
// Styled components
// ---------------------------------------------------------------------------

const SectionHeader = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 30
});

const CarouselContainer = styled(Box)({
    marginBottom: 40
});

const CarouselFrame = styled(Box)({
    position: 'relative',
    width: '100%',
    height: '420px',
    overflow: 'hidden',
    backgroundColor: '#0d0d14',
    borderRadius: '6px'
});

const NavButton = styled(Box)<{ side: 'left' | 'right' }>(({ side }) => ({
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    ...(side === 'left' ? { left: 12 } : { right: 12 }),
    zIndex: 2,
    width: 36,
    height: 36,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: '50%',
    cursor: 'pointer',
    color: '#fff',
    transition: 'background-color 0.2s',
    '&:hover': { backgroundColor: 'rgba(0,0,0,0.8)' }
}));

const DotsRow = styled(Box)({
    display: 'flex',
    justifyContent: 'center',
    gap: 8,
    marginTop: 14
});

const Dot = styled(Box)<{ active: boolean }>(({ active }) => ({
    width: 8,
    height: 8,
    borderRadius: '50%',
    backgroundColor: active ? colors.primary : '#444',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
}));

const DetailsRow = styled(Box)(({ theme }) => ({
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: 24,
    marginBottom: 40,
    [theme.breakpoints.up('md')]: {
        gridTemplateColumns: '2fr 1fr'
    }
}));

const DescriptionCard = styled(Box)({
    backgroundColor: '#15151f',
    borderRadius: '6px',
    padding: '28px 24px'
});

const MetaCard = styled(Box)({
    backgroundColor: '#15151f',
    borderRadius: '6px',
    padding: '28px 24px'
});

const MetaList = styled('ul')({
    listStyle: 'none',
    margin: 0,
    padding: 0
});

const MetaItem = styled('li')({
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    paddingBottom: 14,
    marginBottom: 14,
    borderBottom: '1px solid rgba(255,255,255,0.07)',
    '&:last-child': {
        borderBottom: 'none',
        marginBottom: 0,
        paddingBottom: 0
    }
});

const MetaLabel = styled('h6')({
    margin: 0,
    fontSize: '10px',
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
    color: colors.secondaryText,
    fontWeight: 600
});

const MetaValue = styled('span')({
    fontSize: '13px',
    color: '#ccc',
    lineHeight: 1.5
});

const BackLink = styled(Link)({
    display: 'inline-flex',
    alignItems: 'center',
    fontSize: '11px',
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
    fontWeight: 600,
    color: colors.secondaryText,
    textDecoration: 'none',
    marginBottom: 40,
    transition: 'color 0.2s',
    '&:hover': { color: colors.primary }
});
