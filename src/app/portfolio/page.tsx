'use client';

import React, { useState } from 'react';
import { Box, Typography, Card, CardContent, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import ExpandIcon from '@mui/icons-material/Expand';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Link from 'next/link';
import { projects, projectCategories } from '../../content';
import { colors } from '../../styles/theme';

export default function Portfolio() {
    const [activeFilter, setActiveFilter] = useState('all');
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const filteredProjects =
        activeFilter === 'all' ? projects : projects.filter((project) => project.category === activeFilter);

    const handleImageClick = (fullImage: string) => {
        setSelectedImage(fullImage);
    };

    const closeModal = () => {
        setSelectedImage(null);
    };

    return (
        <Box>
            {/* Filter Navigation */}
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

            {/* Portfolio Grid */}
            <PortfolioGrid>
                {filteredProjects.map((project) => (
                    <PortfolioItem key={project.id}>
                        <PortfolioImageFrame onClick={() => handleImageClick(project.fullImage)}>
                            <img src={project.thumbnail} alt={project.title} />

                            {/* Expand Icon */}
                            <ExpandIconOverlay className="expand-icon">
                                <ExpandIcon />
                            </ExpandIconOverlay>

                            {/* Sliding Text Overlay */}
                            <HoverOverlay className="hover-overlay">
                                <HoverProjectTitle>{project.title}</HoverProjectTitle>
                                <HoverProjectDescription>{project.description}</HoverProjectDescription>
                                <Link href={`/portfolio/${project.id}`} passHref>
                                    <HoverReadMoreLink>
                                        Read more
                                        <ChevronRightIcon />
                                    </HoverReadMoreLink>
                                </Link>
                            </HoverOverlay>
                        </PortfolioImageFrame>

                        <CardContent sx={{ p: 0 }}>
                            <ProjectTitle>{project.title}</ProjectTitle>
                            <ProjectDescription>{project.description}</ProjectDescription>
                            <Link href={`/portfolio/${project.id}`} passHref>
                                <ReadMoreLink>
                                    Read more
                                    <ChevronRightIcon />
                                </ReadMoreLink>
                            </Link>
                        </CardContent>
                    </PortfolioItem>
                ))}
            </PortfolioGrid>

            {/* Image Modal */}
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
                    onClick={closeModal}>
                    <Box
                        component="img"
                        src={selectedImage}
                        alt="Portfolio item"
                        sx={{
                            maxWidth: '90%',
                            maxHeight: '90%',
                            objectFit: 'contain'
                        }}
                    />
                </Box>
            )}

            {/* Brands Section */}
            <Box sx={{ mt: 8 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
                    {[1, 2, 3, 1].map((brand, index) => (
                        <Box
                            key={index}
                            component="img"
                            src={`/images/brands/${brand}.png`}
                            alt={`Brand ${brand}`}
                            sx={{
                                width: 120,
                                height: 120,
                                opacity: 0.6,
                                transition: '0.4s ease-in-out',
                                '&:hover': {
                                    opacity: 1
                                }
                            }}
                        />
                    ))}
                </Box>
            </Box>

            {/* Footer */}
            <Box sx={{ mt: 8 }}>
                <Box
                    component="footer"
                    sx={{
                        width: '100%',
                        padding: '17px 30px 7px',
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        background: `linear-gradient(159deg, ${colors.cardBackground} 0%, ${colors.cardBackgroundAlt} 100%)`,
                        boxShadow: '0 1px 4px 0 rgba(15, 15, 20, 0.1)',
                        fontSize: '11px',
                        color: colors.secondaryText,
                        '& div': {
                            marginBottom: '10px'
                        },
                        '& a': {
                            transition: '0.2s ease-in-out',
                            '&:hover': {
                                color: colors.primaryText
                            }
                        }
                    }}>
                    <Box>© 2020 Artur Carter</Box>
                    <Box>
                        Template author:{' '}
                        <Box component="a" href="https://themeforest.net/user/millerdigitaldesign" target="_blank">
                            Nazar Miller
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}

// ---------------------------STYLED COMPONENTS-------------------------------------------//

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
    '&:hover': {
        color: colors.primary,
        backgroundColor: 'transparent'
    },
    '&::after': {
        content: '""',
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: active ? '100%' : '0%',
        height: '1px',
        backgroundColor: colors.primary,
        transition: 'width 0.3s ease-in-out'
    },
    position: 'relative'
}));

const PortfolioGrid = styled(Box)(({ theme }) => ({
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: 30,
    [theme.breakpoints.up('md')]: {
        gridTemplateColumns: 'repeat(2, 1fr)'
    }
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
    '& img': {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transition: 'transform 0.4s ease-in-out'
    },
    '&:hover img': {
        transform: 'scale(1.05)'
    },
    '&:hover .hover-overlay': {
        transform: 'translateY(0)'
    },
    '&:hover .expand-icon': {
        opacity: 1
    }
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
    backgroundColor: 'rgba(255, 193, 7, 0.9)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0,
    transition: 'opacity 0.4s ease-in-out',
    '& .MuiSvgIcon-root': {
        fontSize: 20,
        color: colors.contentBackground
    }
});

const HoverProjectTitle = styled(Typography)({
    fontSize: '17px',
    fontWeight: 600,
    color: colors.primaryText,
    marginBottom: 10
});

const HoverProjectDescription = styled(Typography)({
    fontSize: '12px',
    color: colors.secondaryText,
    lineHeight: 1.5,
    marginBottom: 15
});

const HoverReadMoreLink = styled(Button)({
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
        '& .MuiSvgIcon-root': {
            transform: 'translateX(5px)'
        }
    },
    '& .MuiSvgIcon-root': {
        fontSize: 14,
        marginLeft: 5,
        transition: 'transform 0.2s ease-in-out'
    }
});

const ProjectTitle = styled(Typography)({
    fontSize: '17px',
    fontWeight: 600,
    color: colors.primaryText,
    marginBottom: 15
});

const ProjectDescription = styled(Typography)({
    fontSize: '12px',
    color: colors.secondaryText,
    lineHeight: 1.7,
    marginBottom: 15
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
        '& .MuiSvgIcon-root': {
            transform: 'translateX(5px)'
        }
    },
    '& .MuiSvgIcon-root': {
        fontSize: 14,
        marginLeft: 5,
        transition: 'transform 0.2s ease-in-out'
    }
});
