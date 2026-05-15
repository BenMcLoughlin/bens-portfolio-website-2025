import React from 'react';
import { Box, Container } from '@mui/material';
import { colors } from '@/styles/theme';

function BrandsRow() {
    return (
        <Container sx={{ mt: 8 }}>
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
                            '&:hover': { opacity: 1 }
                        }}
                    />
                ))}
            </Box>
        </Container>
    );
}

export function PageFooter() {
    return (
        <>
            <BrandsRow />
            <Container sx={{ mt: 8 }}>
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
                        '& div': { marginBottom: '10px' },
                        '& a': {
                            transition: '0.2s ease-in-out',
                            '&:hover': { color: colors.primaryText }
                        }
                    }}>
                    <Box>© 2025 Ben McLoughlin</Box>
                </Box>
            </Container>
        </>
    );
}
