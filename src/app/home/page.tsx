import React from 'react';
import { Box, Container } from '@mui/material';
import { services } from '@/content';
import { Banner, StatsSection, Services, Pricing, Recommendations } from '@/components/home';
import { getPersonalInfo, extractPersonalInfo } from '@/lib/contentful-api';

export default async function Home() {
    const personalInfoEntry = await getPersonalInfo();
    const personalInfo = personalInfoEntry ? extractPersonalInfo(personalInfoEntry) : null;

    return (
        <Box component="main" sx={{ flexGrow: 1, overflow: 'hidden' }}>
            <Banner personalInfo={personalInfo} />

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
