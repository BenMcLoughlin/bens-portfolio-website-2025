'use client';

import React, { useState } from 'react';
import { Box, Card, CardContent, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import ExpandIcon from '@mui/icons-material/Expand';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Link from 'next/link';
import Image from 'next/image';
import Text from '@/components/shared/Text';
import { PageFooter } from '@/components/shared/PageFooter';
import { ExtractedProject } from '@/lib/contentful-api';
import { colors } from '@/styles/theme';

interface Category {
    key: string;
    label: string;
}

interface PortfolioClientProps {
    projects: ExtractedProject[];
    projectCategories: Category[];
}

export default function PortfolioClient({ projects, projectCategories }: PortfolioClientProps) {
    const [activeFilter, setActiveFilter] = useState('all');
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const filteredProjects =
        activeFilter === 'all' ? projects : projects.filter((project) => project.category === activeFilter);

    return (
        <Box>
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

            <PortfolioGrid>
                {filteredProjects.map((project) => (
                    <PortfolioItem key={project.id}>
                        <PortfolioImageFrame onClick={() => setSelectedImage(project.thumbnail)}>
                            <Image src={project.thumbnail} alt={project.title} fill style={{ objectFit: 'cover' }} />

                            <ExpandIconOverlay className="expand-icon">
                                <ExpandIcon />
                            </ExpandIconOverlay>

                            <HoverOverlay className="hover-overlay">
                                <Text.HeadingCard color="primary" sx={{ mb: 1 }}>
                                    {project.title}
                                </Text.HeadingCard>
                                <Text.BodySmall sx={{ mb: 2 }}>{project.shortDescription}</Text.BodySmall>
                                <Link href={`/portfolio/${project.slug}`} passHref>
                                    <ReadMoreLink>
                                        Read more
                                        <ChevronRightIcon />
                                    </ReadMoreLink>
                                </Link>
                            </HoverOverlay>
                        </PortfolioImageFrame>

                        <CardContent sx={{ p: 0 }}>
                            <Text.HeadingCard color="primary" sx={{ mb: 2 }}>
                                {project.title}
                            </Text.HeadingCard>
                            <Text.BodySmall sx={{ mb: 2, lineHeight: 1.7 }}>{project.shortDescription}</Text.BodySmall>
                            <Link href={`/portfolio/${project.slug}`} passHref>
                                <ReadMoreLink>
                                    Read more
                                    <ChevronRightIcon />
                                </ReadMoreLink>
                            </Link>
                        </CardContent>
                    </PortfolioItem>
                ))}
            </PortfolioGrid>

            {selectedImage && (
                <Box
                    sx={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.9)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 9999,
                        cursor: 'pointer'
                    }}
                    onClick={() => setSelectedImage(null)}>
                    <Box
                        component="img"
                        src={selectedImage}
                        alt="Portfolio item"
                        sx={{ maxWidth: '90%', maxHeight: '90%', objectFit: 'contain' }}
                    />
                </Box>
            )}

            <PageFooter />
        </Box>
    );
}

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

const PortfolioGrid = styled(Box)(({ theme }) => ({
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: 30,
    [theme.breakpoints.up('md')]: { gridTemplateColumns: 'repeat(2, 1fr)' }
}));

const PortfolioItem = styled(Card)({
    background: 'transparent',
    boxShadow: 'none',
    marginBottom: 30
});

const PortfolioImageFrame = styled(Box)({
    position: 'relative',
    overflow: 'hidden',
    marginBottom: 20,
    cursor: 'pointer',
    height: '250px',
    '& img': { transition: 'transform 0.4s ease-in-out' },
    '&:hover img': { transform: 'scale(1.05)' },
    '&:hover .hover-overlay': { transform: 'translateY(0)' },
    '&:hover .expand-icon': { opacity: 1 }
});

const HoverOverlay = styled(Box)({
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    background: 'linear-gradient(180deg, rgba(30, 30, 40, 0) 0%, rgba(30, 30, 40, 0.9) 100%)',
    padding: '30px 20px 20px',
    transform: 'translateY(100%)',
    transition: 'transform 0.4s ease-in-out'
});

const ExpandIconOverlay = styled(Box)({
    position: 'absolute',
    top: 15,
    right: 15,
    width: 40,
    height: 40,
    backgroundColor: `${colors.primary}e6`,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0,
    transition: 'opacity 0.4s ease-in-out',
    '& .MuiSvgIcon-root': { fontSize: 20, color: colors.contentBackground }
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
