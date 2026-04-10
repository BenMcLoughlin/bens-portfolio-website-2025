'use client';

import React, { useState, useEffect } from 'react';
import { Box, Avatar, Divider, LinearProgress, List, ListItem, CircularProgress } from '@mui/material';
import { styled } from '@mui/material/styles';
import { colors } from '../../styles/theme';
import { developerSkills, hardSkills, knowledgeList, socialLinks } from '../../content';
import { getPersonalInfo, extractPersonalInfo } from '../../lib/contentful-api';
import Text from '../shared/Text';
import Button from '../shared/Button';

const InfoBar = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [contentfulData, setContentfulData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [animateSkills, setAnimateSkills] = useState(false);

    useEffect(() => {
        async function fetchContentfulData() {
            try {
                setIsLoading(true);
                const data = await getPersonalInfo();
                if (data) {
                    const extracted = extractPersonalInfo(data);
                    setContentfulData(extracted);
                }
            } catch (error) {
                console.error('Error fetching Contentful data:', error);
                setError('Failed to load data. Please try again later.');
            } finally {
                setIsLoading(false);
            }
        }
        fetchContentfulData();
    }, []);

    useEffect(() => {
        if (!isLoading && contentfulData) {
            const timer = setTimeout(() => setAnimateSkills(true), 300);
            return () => clearTimeout(timer);
        }
    }, [isLoading, contentfulData]);

    const calculateAge = (birthDate: string) => {
        const today = new Date();
        const birth = new Date(birthDate);
        let age = today.getFullYear() - birth.getFullYear();
        const hasHadBirthdayThisYear =
            today.getMonth() > birth.getMonth() ||
            (today.getMonth() === birth.getMonth() && today.getDate() >= birth.getDate());
        if (!hasHadBirthdayThisYear) age--;
        return age;
    };

    if (isLoading) {
        return <LoadingScreen />;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    console.log(JSON.stringify(contentfulData, null, 2));

    if (!contentfulData) {
        return null;
    }

    const age = calculateAge(contentfulData.birthDate);
    return (
        <InfoBarContainer>
            <ProfileSection>
                <Box sx={{ position: 'relative', display: 'inline-block' }}>
                    <StyledAvatar src={contentfulData.avatar} />
                    <AvailableLamp />
                </Box>
                <Text.HeadingSmall color="primary" align="center" sx={{ mb: 1, fontWeight: 700 }}>
                    {contentfulData.name}
                </Text.HeadingSmall>
                <Text.LabelSubtle color="secondary" align="center">
                    {contentfulData.title} <br />
                </Text.LabelSubtle>
            </ProfileSection>

            <ScrollContent>
                {/* Personal Info */}
                <Box sx={{ p: '15px 15px' }}>
                    <List sx={{ p: 0 }}>
                        <ListItem sx={{ p: 0, mb: 0.5, justifyContent: 'space-between' }}>
                            <Text.LabelBold color="primary">Residence:</Text.LabelBold>
                            <Text.BodySmall color="secondary">{contentfulData.residence}</Text.BodySmall>
                        </ListItem>
                        <ListItem sx={{ p: 0, mb: 0.5, justifyContent: 'space-between' }}>
                            <Text.LabelBold color="primary">City:</Text.LabelBold>
                            <Text.BodySmall color="secondary">{contentfulData.city}</Text.BodySmall>
                        </ListItem>
                        <ListItem sx={{ p: 0, mb: 0.5, justifyContent: 'space-between' }}>
                            <Text.LabelBold color="primary">Age:</Text.LabelBold>
                            <Text.BodySmall color="secondary">{age}</Text.BodySmall>
                        </ListItem>
                    </List>
                </Box>

                <Divider sx={{ bgcolor: colors.mutedText, opacity: 0.3 }} />

                {/* Language Skills */}
                <DeveloperSkillsContainer>
                    {developerSkills.map((skill) => (
                        <LanguageSkillItem key={skill.name}>
                            <CircularProgressContainer>
                                <CircularProgress
                                    variant="determinate"
                                    value={animateSkills ? skill.value : 0}
                                    size={45}
                                    thickness={3}
                                    sx={{
                                        color: colors.primary,
                                        '& .MuiCircularProgress-circle': {
                                            strokeLinecap: 'round',
                                            transition: `stroke-dashoffset 1400ms ease-in-out ${developerSkills.indexOf(skill) * 100}ms`
                                        }
                                    }}
                                />
                                <CircularProgress
                                    variant="determinate"
                                    value={100}
                                    size={45}
                                    thickness={3}
                                    sx={{
                                        color: colors.contentBackground,
                                        position: 'absolute',
                                        zIndex: -1
                                    }}
                                />
                                <CircularProgressText>{skill.value}</CircularProgressText>
                            </CircularProgressContainer>
                            <Text.BodySmall color="primary">{skill.name}</Text.BodySmall>
                        </LanguageSkillItem>
                    ))}
                </DeveloperSkillsContainer>

                <Divider sx={{ bgcolor: colors.mutedText, opacity: 0.3 }} />

                {/* Hard Skills */}
                <Box sx={{ p: '30px 15px' }}>
                    {hardSkills.map((skill) => (
                        <Box key={skill.name} sx={{ mb: 2 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                <Text.BodySmall color="primary">{skill.name}</Text.BodySmall>
                                <Text.Percentage>{skill.value} %</Text.Percentage>
                            </Box>
                            <SkillBar
                                variant="determinate"
                                value={animateSkills ? skill.value : 0}
                                sx={{
                                    '& .MuiLinearProgress-bar': {
                                        transition: `transform 1400ms ease-in-out ${300 + hardSkills.indexOf(skill) * 100}ms`
                                    }
                                }}
                            />
                        </Box>
                    ))}
                </Box>

                <Divider sx={{ bgcolor: colors.mutedText, opacity: 0.3 }} />

                {/* Knowledge List */}
                <KnowledgeList>
                    {knowledgeList.map((item, index) => (
                        <ListItem key={index}>{item}</ListItem>
                    ))}
                </KnowledgeList>

                <Divider sx={{ bgcolor: colors.mutedText, opacity: 0.3 }} />

                {/* Download CV */}
                <Box sx={{ p: '15px 15px', textAlign: 'center' }}>
                    <Button.Download href={contentfulData.cvDownloadUrl} download>
                        Download CV
                    </Button.Download>
                </Box>
            </ScrollContent>

            {/* Social Links */}
            <SocialLinks>
                {socialLinks.map((link) => (
                    <Box
                        key={link.id}
                        component="a"
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                            color: colors.secondaryText,
                            transition: '0.2s ease-in-out',
                            fontSize: '14px',
                            '&:hover': {
                                textShadow: '0 0 3px rgba(250, 250, 252, 0.4)',
                                color: colors.primaryText
                            }
                        }}>
                        ○
                    </Box>
                ))}
            </SocialLinks>
        </InfoBarContainer>
    );
};

const LoadingScreen = () => (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
    </Box>
);

const ErrorMessage = ({ message }: { message: string }) => (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Text.BodyLarge color="primary">{message}</Text.BodyLarge>
    </Box>
);

export default InfoBar;

// ---------------------------STYLED COMPONENTS-------------------------------------------//

const InfoBarContainer = styled(Box)(() => ({
    width: 290,
    minWidth: 290,
    backgroundColor: colors.sidebarBackground,
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 3px 8px 0 rgba(15, 15, 20, 0.2)',
    transition: '0.55s ease-in-out',
    borderRadius: '8px',
    overflow: 'hidden'
}));

const ProfileSection = styled(Box)(({ theme }) => ({
    padding: 30,
    textAlign: 'center',
    background: theme.gradients.header,
    flexShrink: 0,
    boxShadow: '0 1px 4px 0 rgba(15, 15, 20, 0.1)'
}));

const StyledAvatar = styled(Avatar)(({ theme }) => ({
    width: 90,
    height: 90,
    margin: '0 auto',
    marginBottom: theme.spacing(2),
    boxShadow: '0 3px 8px 0 rgba(15, 15, 20, 0.2)',
    position: 'relative'
}));

const AvailableLamp = styled(Box)({
    position: 'absolute',
    bottom: 3,
    right: 5,
    height: 15,
    width: 15,
    background: colors.primary,
    borderRadius: '50%',
    zIndex: 2,
    '&::before': {
        content: '""',
        position: 'absolute',
        bottom: -4,
        right: -4,
        background: colors.primaryText,
        height: 23,
        width: 23,
        borderRadius: '50%',
        animation: 'puls 1s infinite'
    },
    '@keyframes puls': {
        '0%': {
            transform: 'scale(0.6)',
            opacity: 1
        },
        '100%': {
            transform: 'scale(1)',
            opacity: 0
        }
    }
});

const ScrollContent = styled(Box)({
    flex: 1,
    overflowY: 'auto',
    paddingBottom: 8
});

const SkillBar = styled(LinearProgress)(({ theme }) => ({
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.contentBackground,
    '& .MuiLinearProgress-bar': {
        backgroundColor: theme.palette.primary.main
    }
}));

const CircularProgressContainer = styled(Box)({
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 15px'
});

const CircularProgressText = styled(Text.Percentage)({
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '10px',
    color: colors.secondaryText,
    fontWeight: 500,
    '&::after': {
        content: "'%'",
        fontSize: '8px',
        marginLeft: '1px'
    }
});

const DeveloperSkillsContainer = styled(Box)({
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: '30px 15px'
});

const LanguageSkillItem = styled(Box)({
    width: '33.33333%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 15
});

const KnowledgeList = styled(List)({
    paddingLeft: 0,
    padding: '15px 0',
    '& .MuiListItem-root': {
        listStyleType: 'none',
        marginBottom: 5,
        color: colors.secondaryText,
        padding: '0 15px',
        fontSize: '12px',
        '&::before': {
            content: '"✓"',
            marginRight: 10,
            fontSize: 9,
            color: colors.primary
        }
    }
});

const SocialLinks = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 35px',
    height: 50,
    flexShrink: 0,
    background: theme.gradients.header,
    boxShadow: '0 1px 4px 0 rgba(15, 15, 20, 0.1)'
}));
