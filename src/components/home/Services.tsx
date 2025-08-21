'use client';

import React from 'react';
import { Box, Button, Card, CardContent } from '@mui/material';
import { styled } from '@mui/material/styles';
import { motion, easeOut } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Text from '@/components/shared/Text';

interface Service {
    title: string;
    description: string;
}

const MotionServiceCard = motion(
    styled(Card)(({ theme }) => ({
        background: theme.gradients.card,
        boxShadow: '0 3px 8px 0 rgba(15, 15, 20, 0.2)',
        transition: 'all 0.4s ease-in-out',
        marginBottom: 30
    }))
);

export const Services = ({ services }: { services: Service[] }) => {
    const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30, scale: 0.95 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.6, ease: easeOut }
        }
    };

    return (
        <>
            {/* Section title */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6 }}>
                <Text.HeadingSection
                    component="h2"
                    gutterBottom
                    sx={{ fontSize: '17px', fontWeight: 600, color: 'primary.main', mb: 3 }}>
                    My Services
                </Text.HeadingSection>
            </motion.div>

            {/* Cards */}
            <motion.div ref={ref} variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 4 }}>
                    {services.map((service) => (
                        <MotionServiceCard
                            key={service.title}
                            variants={itemVariants}
                            whileHover={{ y: -5, boxShadow: '0 8px 25px 0 rgba(15, 15, 20, 0.4)' }}>
                            <CardContent sx={{ p: 4 }}>
                                {/* Card title */}
                                <Text.HeadingCard
                                    component="h3"
                                    gutterBottom
                                    sx={{ fontSize: '14px', fontWeight: 600, mb: 2, color: 'text.primary' }}>
                                    {service.title}
                                </Text.HeadingCard>

                                {/* Description */}
                                <Text.BodySmall
                                    color="secondary"
                                    sx={{ mb: 2, fontSize: '12px', color: 'text.secondary' }}>
                                    {service.description}
                                </Text.BodySmall>

                                {/* CTA */}
                                <Button
                                    variant="text"
                                    disableRipple
                                    sx={{
                                        p: 0,
                                        minWidth: 0,
                                        '&:hover': { transform: 'translateX(5px)', background: 'transparent' }
                                    }}
                                    aria-label={`Order ${service.title}`}>
                                    <Text.Button
                                        sx={{ fontSize: '10px', letterSpacing: '1.5px', color: 'primary.main' }}>
                                        Order now →
                                    </Text.Button>
                                </Button>
                            </CardContent>
                        </MotionServiceCard>
                    ))}
                </Box>
            </motion.div>
        </>
    );
};
