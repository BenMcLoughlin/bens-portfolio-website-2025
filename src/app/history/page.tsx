'use client';

import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { workHistory, education } from '../../content';

export default function History() {
    return (
        <Box sx={{ py: 8 }}>
            <Container>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 700, mb: 4 }}>
                    Work History
                </Typography>

                <TimelineContainer>
                    {workHistory.map((item, index) => (
                        <TimelineItem key={index}>
                            <TimelineContent>
                                <Typography variant="h6" color="primary" gutterBottom>
                                    {item.year}
                                </Typography>
                                <Typography variant="h5" gutterBottom>
                                    {item.title}
                                </Typography>
                                <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                                    {item.company}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {item.description}
                                </Typography>
                            </TimelineContent>
                        </TimelineItem>
                    ))}
                </TimelineContainer>

                <Box sx={{ mt: 8 }}>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 700, mb: 4 }}>
                        Education
                    </Typography>

                    <TimelineContainer>
                        {education.map((item, index) => (
                            <TimelineItem key={index}>
                                <TimelineContent>
                                    <Typography variant="h6" color="primary" gutterBottom>
                                        {item.year}
                                    </Typography>
                                    <Typography variant="h5" gutterBottom>
                                        {item.title}
                                    </Typography>
                                    <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                                        {item.institution}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {item.description}
                                    </Typography>
                                </TimelineContent>
                            </TimelineItem>
                        ))}
                    </TimelineContainer>
                </Box>
            </Container>
        </Box>
    );
}

// ---------------------------STYLED COMPONENTS-------------------------------------------//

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
            '&::before': {
                left: 0,
                right: 'auto'
            }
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
