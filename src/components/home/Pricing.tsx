'use client';

import React from 'react';
import { Box, Button, Card, CardContent } from '@mui/material';
import { styled } from '@mui/material/styles';
import { pricePlans } from '@/content';
import { colors } from '@/styles/theme';
import Text from '@/components/shared/Text';

export function Pricing() {
    return (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 4 }}>
            {pricePlans.map((plan) => {
                const CardComponent = plan.popular ? PopularPriceCard : PriceCard;
                return (
                    <CardComponent key={plan.title}>
                        <CardContent sx={{ p: 4 }}>
                            {/* Plan title */}
                            <Text.HeadingCard
                                component="h3"
                                gutterBottom
                                sx={{ fontSize: '14px', fontWeight: 600, mb: 4, color: 'text.primary' }}>
                                {plan.title}
                            </Text.HeadingCard>

                            {/* Price */}
                            <Box sx={{ mb: 4 }}>
                                <Text.Price sx={{ fontSize: '32px', fontWeight: 600, color: 'primary.main' }}>
                                    {plan.price}
                                    {plan.suffix && (
                                        <Box component="span">
                                            <Text.LabelRegular
                                                component="span"
                                                sx={{ fontSize: '12px', color: 'text.primary', opacity: 0.6, ml: 0.5 }}>
                                                {plan.suffix}
                                            </Text.LabelRegular>
                                        </Box>
                                    )}
                                </Text.Price>
                            </Box>

                            {/* Features */}
                            <Box component="ul" sx={{ p: 0, m: 0, mb: 4, listStyle: 'none' }}>
                                {plan.features.map((feature, index) => {
                                    const available = index < plan.availableFeatures;
                                    return (
                                        <Text.BodySmall
                                            component="li"
                                            key={feature}
                                            sx={{
                                                mb: 2,
                                                fontSize: '12px',
                                                opacity: available ? 1 : 0.3,
                                                display: 'flex',
                                                alignItems: 'center',
                                                '&::before': {
                                                    content: available ? '"✓"' : '"✗"',
                                                    color: 'primary.main',
                                                    fontSize: '9px',
                                                    display: 'inline-block',
                                                    width: '1em',
                                                    mr: 1
                                                }
                                            }}>
                                            {feature}
                                        </Text.BodySmall>
                                    );
                                })}
                            </Box>

                            {/* CTA */}
                            <Button
                                variant="text"
                                disableRipple
                                sx={{
                                    color: 'primary.main',
                                    p: 0,
                                    minWidth: 0,
                                    '&:hover': { transform: 'translateX(5px)', background: 'transparent' }
                                }}
                                aria-label={`Order ${plan.title}`}>
                                <Text.Button sx={{ fontSize: '10px', letterSpacing: '1.5px' }}>Order now →</Text.Button>
                            </Button>

                            {/* Note */}
                            {plan.note && (
                                <Text.Footer
                                    sx={{
                                        fontSize: '8px',
                                        opacity: 0.4,
                                        mt: 2,
                                        position: 'absolute',
                                        bottom: 10,
                                        left: 0,
                                        width: '100%',
                                        textAlign: 'center'
                                    }}>
                                    {plan.note}
                                </Text.Footer>
                            )}
                        </CardContent>
                    </CardComponent>
                );
            })}
        </Box>
    );
}

// ---------------------------STYLED COMPONENTS-------------------------------------------//

const PriceCard = styled(Card)(({ theme }) => ({
    background: theme.gradients.card,
    boxShadow: '0 3px 8px 0 rgba(15, 15, 20, 0.2)',
    position: 'relative',
    marginBottom: 30
}));

const PopularPriceCard = styled(PriceCard)({
    transform: 'scale(1.05)',
    border: `2px solid ${colors.primary}`,
    '&::before': {
        content: '"Popular"',
        position: 'absolute',
        top: -10,
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: colors.primary,
        color: colors.contentBackground,
        padding: '5px 15px',
        fontSize: '10px',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '1px'
    }
});
