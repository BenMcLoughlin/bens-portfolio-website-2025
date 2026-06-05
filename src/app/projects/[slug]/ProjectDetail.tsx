'use client';

import React from 'react';
import { Box, Chip, Button } from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LaunchIcon from '@mui/icons-material/Launch';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Image from 'next/image';
import Link from 'next/link';
import Text from '@/components/shared/Text';
import { PageFooter } from '@/components/shared/PageFooter';
import { ExtractedProject, extractRichTextParagraphs } from '@/lib/contentful-api';
import { useCarousel } from '@/hooks';
import { colors } from '@/styles/theme';

interface ProjectDetailProps {
    project: ExtractedProject;
}

export default function ProjectDetail({ project }: ProjectDetailProps) {
    const paragraphs = extractRichTextParagraphs(project.description);

    const { images: allImages, activeIndex, setActiveIndex, prev, next } = useCarousel(project);

    return (
        <PageWrapper>
            <SectionHeader>
                <Text.HeadingSection sx={{ flex: 1, textAlign: 'center' }}>{project.title}</Text.HeadingSection>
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
                        borderRadius: '4px',
                        flexShrink: 0
                    }}
                />
            </SectionHeader>

            <CarouselContainer>
                <CarouselFrame>
                    {allImages.length === 0 ? (
                        <NoImagePlaceholder>No images available</NoImagePlaceholder>
                    ) : (
                        <Image
                            key={allImages[activeIndex]}
                            src={allImages[activeIndex]}
                            alt={`${project.title} screenshot ${activeIndex + 1}`}
                            fill
                            style={{ objectFit: 'contain' }}
                            priority={activeIndex === 0}
                        />
                    )}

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

                {allImages.length > 1 && (
                    <DotsRow>
                        {allImages.map((_, i) => (
                            <Dot key={i} active={i === activeIndex} onClick={() => setActiveIndex(i)} />
                        ))}
                    </DotsRow>
                )}
            </CarouselContainer>

            <DetailsRow>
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

            <BackLink href="/projects">
                <ArrowBackIcon sx={{ fontSize: 14, mr: 0.75 }} />
                Back to Projects
            </BackLink>

            <PageFooter />
        </PageWrapper>
    );
}

const fadeUp = keyframes`
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0);    }
`;

const PageWrapper = styled(Box)(({ theme }) => ({
    padding: '32px 40px 40px',
    animation: `${fadeUp} 0.4s ease-out both`,
    [theme.breakpoints.down('md')]: {
        padding: '24px 20px'
    }
}));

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
    backgroundColor: colors.surfaceDeep,
    borderRadius: '6px'
});

const NavButton = styled('button')<{ side: 'left' | 'right' }>(({ side }) => ({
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
    backgroundColor: colors.navButtonBg,
    border: 'none',
    borderRadius: '50%',
    cursor: 'pointer',
    color: colors.primaryText,
    transition: 'background-color 0.2s',
    '&:hover': { backgroundColor: colors.navButtonHover },
    '&:focus-visible': {
        outline: `2px solid ${colors.primary}`,
        outlineOffset: '2px'
    }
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
    backgroundColor: active ? colors.primary : colors.dotInactive,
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
    backgroundColor: colors.surfaceCard,
    borderRadius: '6px',
    padding: '28px 24px'
});

const MetaCard = styled(Box)({
    backgroundColor: colors.surfaceCard,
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
    borderBottom: `1px solid ${colors.subtleBorder}`,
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
    color: colors.subtleText,
    lineHeight: 1.5
});

const NoImagePlaceholder = styled(Box)({
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '11px',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    color: colors.secondaryText,
    opacity: 0.4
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
