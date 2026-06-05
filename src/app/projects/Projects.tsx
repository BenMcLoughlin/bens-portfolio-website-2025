'use client';

import React, { useState } from 'react';
import { Box, Card, Button } from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Text from '@/components/shared/Text';
import { PageFooter } from '@/components/shared/PageFooter';
import { ExtractedProject } from '@/lib/contentful-api';
import { colors } from '@/styles/theme';

interface Category {
    key: string;
    label: string;
}

interface ProjectsProps {
    projects: ExtractedProject[];
    projectCategories: Category[];
}

export default function Projects({ projects, projectCategories }: ProjectsProps) {
    const [activeFilter, setActiveFilter] = useState('all');
    const router = useRouter();

    const filteredProjects =
        activeFilter === 'all' ? projects : projects.filter((project) => project.category === activeFilter);

    return (
        <PageWrapper>
            <FilterContainer>
                {projectCategories.map((category) => (
                    <FilterLink
                        key={category.key}
                        active={activeFilter === category.key}
                        onClick={() => setActiveFilter(category.key)}>
                        {category.label}
                    </FilterLink>
                ))}
            </FilterContainer>

            <ProjectsGrid key={activeFilter}>
                {filteredProjects.map((project, index) => (
                    <ProjectItem key={project.id} animIndex={index}>
                        <ProjectImageFrame onClick={() => router.push(`/projects/${project.slug}`)}>
                            {project.thumbnail ? (
                                <Image
                                    src={project.thumbnail}
                                    alt={project.title}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                    sizes="(max-width: 900px) 100vw, 50vw"
                                />
                            ) : (
                                <ImagePlaceholder />
                            )}

                            <HoverOverlay className="hover-overlay">
                                <Text.HeadingCard color="primary" sx={{ mb: 1.5 }}>
                                    {project.title}
                                </Text.HeadingCard>
                                <ReadMoreLink>
                                    READ MORE
                                    <ChevronRightIcon />
                                </ReadMoreLink>
                            </HoverOverlay>
                        </ProjectImageFrame>
                    </ProjectItem>
                ))}
            </ProjectsGrid>

            <PageFooter />
        </PageWrapper>
    );
}

const fadeUp = keyframes`
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0);    }
`;

const PageWrapper = styled(Box)(({ theme }) => ({
    padding: '40px 40px',
    [theme.breakpoints.down('md')]: {
        padding: '24px 20px'
    }
}));

const FilterContainer = styled(Box)({
    marginBottom: 30,
    display: 'flex',
    flexWrap: 'wrap',
    gap: 15
});

const FilterLink = styled(Button)<{ active?: boolean }>(({ active }) => ({
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '1.5px',
    fontWeight: 600,
    color: active ? colors.primary : colors.secondaryText,
    backgroundColor: 'transparent',
    border: 'none',
    padding: '5px 0',
    minWidth: 'auto',
    position: 'relative',
    '&:hover': { color: colors.primary, backgroundColor: 'transparent' },
    '&::after': {
        content: '""',
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: active ? '100%' : '0%',
        height: '1px',
        backgroundColor: colors.primary,
        transition: 'width 0.3s ease-in-out'
    }
}));

const ProjectsGrid = styled(Box)(({ theme }) => ({
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: 30,
    [theme.breakpoints.up('md')]: { gridTemplateColumns: 'repeat(2, 1fr)' }
}));

const ProjectItem = styled(Card)<{ animIndex: number }>(({ animIndex }) => ({
    background: 'transparent',
    boxShadow: 'none',
    animation: `${fadeUp} 0.5s ease-out both`,
    animationDelay: `${animIndex * 80}ms`
}));

const ProjectImageFrame = styled(Box)({
    position: 'relative',
    overflow: 'hidden',
    cursor: 'pointer',
    height: '280px',
    '& img': { transition: 'transform 0.4s ease-in-out' },
    '&:hover img': { transform: 'scale(1.05)' },
    '&:hover .hover-overlay': { transform: 'translateY(0)' }
});

const HoverOverlay = styled(Box)({
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    background: 'linear-gradient(180deg, rgba(30, 30, 40, 0) 0%, rgba(30, 30, 40, 0.92) 100%)',
    padding: '40px 24px 24px',
    transform: 'translateY(100%)',
    transition: 'transform 0.4s ease-in-out'
});

const ImagePlaceholder = styled(Box)({
    width: '100%',
    height: '100%',
    background: colors.cardBackground,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    '&::after': {
        content: '"No Image"',
        fontSize: 11,
        letterSpacing: '1px',
        textTransform: 'uppercase',
        color: colors.secondaryText,
        opacity: 0.4
    }
});

const ReadMoreLink = styled(Button)({
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '1.5px',
    fontWeight: 600,
    color: colors.primary,
    backgroundColor: 'transparent',
    border: 'none',
    padding: 0,
    minWidth: 'auto',
    '&:hover': {
        backgroundColor: 'transparent',
        '& .MuiSvgIcon-root': { transform: 'translateX(5px)' }
    },
    '& .MuiSvgIcon-root': {
        fontSize: 14,
        marginLeft: 5,
        transition: 'transform 0.2s ease-in-out'
    }
});
