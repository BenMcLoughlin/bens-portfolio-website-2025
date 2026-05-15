'use client';

import React from 'react';
import { Box, Typography, Card, Avatar, Rating } from '@mui/material';
import { styled } from '@mui/material/styles';
import { ExtractedTestimonial } from '@/lib/contentful-api';

interface RecommendationsProps {
    testimonials: ExtractedTestimonial[];
}

export function Recommendations({ testimonials }: RecommendationsProps) {
    if (!testimonials || testimonials.length === 0) return null;

    return (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 4 }}>
            {testimonials.map((testimonial, index) => (
                <TestimonialCard key={`${testimonial.id}-${index}`}>
                    <Avatar
                        src={testimonial.avatar}
                        sx={{
                            position: 'absolute',
                            right: 30,
                            top: -15,
                            width: 65,
                            height: 65,
                            boxShadow: '0 3px 8px 0 rgba(15, 15, 20, 0.2)'
                        }}
                    />
                    <Typography variant="h5" color="text.primary" sx={{ fontSize: '14px', fontWeight: 600, mb: 1 }}>
                        {testimonial.name}
                    </Typography>
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ fontSize: '11px', fontStyle: 'italic', mb: 2 }}>
                        {testimonial.role}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '12px', mb: 2 }}>
                        {testimonial.text}
                    </Typography>
                    <Rating value={testimonial.rating} readOnly size="small" sx={{ color: 'primary.main' }} />
                </TestimonialCard>
            ))}
        </Box>
    );
}

// ---------------------------STYLED COMPONENTS-------------------------------------------//

const TestimonialCard = styled(Card)(({ theme }) => ({
    background: theme.gradients.card,
    boxShadow: '0 3px 8px 0 rgba(15, 15, 20, 0.2)',
    padding: '30px',
    position: 'relative',
    marginBottom: 30
}));
