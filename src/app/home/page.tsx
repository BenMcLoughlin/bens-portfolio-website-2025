'use client';

import React from 'react';
import { Box, Container } from '@mui/material';
import { services } from '@/content';
import { Banner, StatsSection, Services, Pricing, Recommendations } from '@/components/home';

export default function Home() {
    return (
        <Box component="main" sx={{ flexGrow: 1, overflow: 'hidden' }}>
            <Banner />

            <Container sx={{ py: 4 }}>
                <StatsSection />
            </Container>

            <Container>
                <Services services={services} />
            </Container>

            <Container sx={{ mt: 8 }}>
                <Pricing />
            </Container>

            <Container sx={{ mt: 8 }}>
                <Recommendations />
            </Container>
        </Box>
    );
}
