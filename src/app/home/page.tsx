import React from 'react';
import { Box, Container } from '@mui/material';
import { Banner, StatsSection, Services, Recommendations } from '@/components/home';
import { getPersonalInfo, extractPersonalInfo } from '@/lib/contentful-api';
import { PLACEHOLDER_STATS, PLACEHOLDER_SERVICES, PLACEHOLDER_TESTIMONIALS } from '@/content/homePlaceholders';

export default async function Home() {
    const personalInfoEntry = await getPersonalInfo();
    const personalInfo = personalInfoEntry ? extractPersonalInfo(personalInfoEntry) : null;

    return (
        <Box component="main" sx={{ flexGrow: 1, overflow: 'hidden' }}>
            <Banner personalInfo={personalInfo} />

            <Container sx={{ py: 4 }}>
                <StatsSection stats={PLACEHOLDER_STATS} />
            </Container>

            <Container>
                <Services services={PLACEHOLDER_SERVICES} />
            </Container>

            <Container sx={{ mt: 8 }}>
                <Recommendations testimonials={PLACEHOLDER_TESTIMONIALS} />
            </Container>
        </Box>
    );
}
