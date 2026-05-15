'use client';

import React from 'react';
import { Box, Container } from '@mui/material';
import { styled } from '@mui/material/styles';
import Text from '@/components/shared/Text';
import { ExtractedWorkExperience, ExtractedEducation } from '@/lib/contentful-api';

interface HistoryClientProps {
    workHistory: ExtractedWorkExperience[];
    education: ExtractedEducation[];
}

interface TimelineEntry {
    id: string;
    year: string;
    primary: string;
    secondary: string;
    tertiary?: string;
}

function TimelineSection({ title, entries }: { title: string; entries: TimelineEntry[] }) {
    return (
        <Box>
            <Text.HeadingSection sx={{ fontWeight: 700, mb: 4 }}>{title}</Text.HeadingSection>
            <TimelineContainer>
                {entries.map((item) => (
                    <TimelineItem key={item.id}>
                        <TimelineContent>
                            <Text.BodySmall color="primary" sx={{ mb: 1, fontWeight: 600 }}>
                                {item.year}
                            </Text.BodySmall>
                            <Text.HeadingCard sx={{ mb: 1 }}>{item.primary}</Text.HeadingCard>
                            <Text.BodySmall color="secondary" sx={{ mb: item.tertiary ? 1 : 0 }}>
                                {item.secondary}
                            </Text.BodySmall>
                            {item.tertiary && <Text.BodySmall color="secondary">{item.tertiary}</Text.BodySmall>}
                        </TimelineContent>
                    </TimelineItem>
                ))}
            </TimelineContainer>
        </Box>
    );
}

export default function HistoryClient({ workHistory, education }: HistoryClientProps) {
    const workEntries: TimelineEntry[] = workHistory.map((item) => ({
        id: item.id,
        year: item.year,
        primary: item.role,
        secondary: item.company,
        tertiary: item.location
    }));

    const educationEntries: TimelineEntry[] = education.map((item) => ({
        id: item.id,
        year: item.year,
        primary: item.degree,
        secondary: item.institution
    }));

    return (
        <Box sx={{ py: 8 }}>
            <Container>
                <TimelineSection title="Work History" entries={workEntries} />
                <Box sx={{ mt: 8 }}>
                    <TimelineSection title="Education" entries={educationEntries} />
                </Box>
            </Container>
        </Box>
    );
}

const TimelineContainer = styled(Box)(({ theme }) => ({
    position: 'relative',
    padding: theme.spacing(2, 0),
    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 2,
        backgroundColor: theme.palette.primary.main
    }
}));

const TimelineItem = styled(Box)(({ theme }) => ({
    position: 'relative',
    marginBottom: theme.spacing(8),
    '&:nth-of-type(even)': {
        '& .MuiBox-root': {
            marginLeft: '50%',
            paddingLeft: theme.spacing(4),
            paddingRight: 0,
            textAlign: 'left',
            '&::before': { left: 0, right: 'auto' }
        }
    }
}));

const TimelineContent = styled(Box)(({ theme }) => ({
    position: 'relative',
    width: '50%',
    padding: theme.spacing(3),
    paddingRight: theme.spacing(4),
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
    boxShadow: '0 3px 8px 0 rgba(15, 15, 20, 0.2)',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: '50%',
        right: -8,
        width: 16,
        height: 16,
        backgroundColor: theme.palette.primary.main,
        borderRadius: '50%',
        transform: 'translateY(-50%)'
    }
}));
