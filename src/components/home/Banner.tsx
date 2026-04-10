'use client';

import React, { useState, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { motion } from 'framer-motion';
import { personalInfo as staticPersonalInfo } from '../../content';
import { colors } from '../../styles/theme';
import Text from '../shared/Text';
import Button from '../shared/Button';
import { ExtractedPersonalInfo } from '../../lib/contentful-api';

interface BannerProps {
    className?: string;
    personalInfo?: ExtractedPersonalInfo | null;
}

export const Banner: React.FC<BannerProps> = ({ className, personalInfo: cmsData }) => {
    // Use CMS data if available, fall back to static content
    const typingTexts = cmsData?.typingTexts?.length ? cmsData.typingTexts : staticPersonalInfo.typingTexts;
    const bannerImage = cmsData?.bannerImage || staticPersonalInfo.bannerImage;
    const personName = cmsData?.name || staticPersonalInfo.name;

    const [typedText, setTypedText] = useState('');
    const [textIndex, setTextIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);

    // Typing animation effect
    useEffect(() => {
        const typingInterval = setInterval(() => {
            if (charIndex < typingTexts[textIndex].length) {
                setTypedText((prev) => prev + typingTexts[textIndex][charIndex]);
                setCharIndex((prev) => prev + 1);
            } else {
                clearInterval(typingInterval);
                setTimeout(() => {
                    setTypedText('');
                    setCharIndex(0);
                    setTextIndex((prev) => (prev + 1) % typingTexts.length);
                }, 2000);
            }
        }, 100);

        return () => clearInterval(typingInterval);
    }, [charIndex, textIndex, typingTexts]);

    return (
        <BannerContainer className={className}>
            <BannerContent>
                {/* Main Title */}
                <BannerTitle>
                    {/* Title  */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}>
                        <Text.DisplayLarge
                            color="primary"
                            sx={{
                                mb: 2,
                                lineHeight: 1.2,
                                fontWeight: 700,
                                fontSize: { xs: '32px', md: '38px', lg: '46px', xl: '34px' }
                            }}>
                            {cmsData?.bannerTitle || 'Discover my Amazing Art Space!'}
                        </Text.DisplayLarge>
                    </motion.div>

                    {/* Subtitle with typing effect */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}>
                        <CodeText sx={{ mb: 4 }}>
                            &lt;<CodeTag>code</CodeTag>&gt; I build <TypingText>{typedText}</TypingText>
                            &lt;/<CodeTag>code</CodeTag>&gt;
                        </CodeText>
                    </motion.div>

                    {/* Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}>
                        <ButtonsFrame>
                            <Button.Primary
                                href="/portfolio"
                                sx={{
                                    height: '45px',
                                    px: 4,
                                    fontSize: '11px',
                                    textTransform: 'uppercase',
                                    letterSpacing: '1.5px',
                                    fontWeight: 600,
                                    borderRadius: 0,
                                    '&:hover': {
                                        transform: 'translateY(-2px)'
                                    }
                                }}>
                                Explore now
                            </Button.Primary>
                        </ButtonsFrame>
                    </motion.div>
                </BannerTitle>
                <Box
                    sx={{
                        display: { xs: 'none', xl: 'none', '2xl': 'flex' },
                        '@media (min-width: 1400px)': { display: 'flex' },
                        alignItems: 'flex-end',
                        flexShrink: 0,
                        alignSelf: 'flex-end'
                    }}>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.8 }}>
                        <BannerPhoto src={bannerImage} alt={personName} />
                    </motion.div>
                </Box>
            </BannerContent>
        </BannerContainer>
    );
};

// ---------------------------STYLED COMPONENTS-------------------------------------------//

const BannerContainer = styled(Box)(() => ({
    position: 'relative',
    overflow: 'visible',
    display: 'flex',
    alignItems: 'center',
    backgroundImage: "url('/images/bg.jpg')",
    backgroundSize: 'cover',
    backgroundPosition: 'center center',
    backgroundRepeat: 'no-repeat',
    backgroundAttachment: 'fixed',
    boxShadow: '0 3px 8px 0 rgba(15, 15, 20, 0.2)',
    marginBottom: '60px',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background:
            'linear-gradient(90deg, rgba(45, 45, 58, 0.85) 15%, rgba(45, 45, 58, 0.6) 50%, rgba(43, 43, 53, 0.6) 100%)'
    }
}));

const BannerContent = styled(Box)(({ theme }) => ({
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    width: '100%',
    padding: '60px 30px 0 30px',
    [theme.breakpoints.down('xl')]: {
        padding: '60px 30px',
        alignItems: 'center'
    },
    [theme.breakpoints.down('md')]: {
        padding: '60px 20px',
        flexDirection: 'column',
        justifyContent: 'center',
        textAlign: 'center'
    }
}));

const BannerTitle = styled(Box)(({ theme }) => ({
    flex: 1,
    minWidth: 0,
    paddingBottom: '60px', // space at bottom when photo is present (xl+)
    paddingRight: '20px', // gap between title and photo
    [theme.breakpoints.down('xl')]: {
        // Photo is hidden below xl — let title use full available width
        paddingBottom: 0,
        paddingRight: 0
    },
    [theme.breakpoints.down('md')]: {
        textAlign: 'center'
    }
}));

const CodeText = styled(Typography)(({ theme }) => ({
    fontSize: '18px',
    fontFamily: '"Courier New", monospace',
    fontWeight: 900,
    color: colors.secondaryText,
    lineHeight: 1.6,
    [theme.breakpoints.down('md')]: {
        fontSize: '16px'
    }
}));

const CodeTag = styled('i')({
    color: colors.primary,
    fontStyle: 'italic'
});

const TypingText = styled('span')({
    color: colors.primaryText,
    fontWeight: 900,
    minHeight: '1em',
    display: 'inline-block',
    '&::after': {
        content: '"|"',
        color: colors.primary,
        animation: 'blink 1s infinite'
    },
    '@keyframes blink': {
        '0%, 50%': { opacity: 1 },
        '51%, 100%': { opacity: 0 }
    }
});

const ButtonsFrame = styled(Box)({
    marginTop: '30px'
});

const BannerPhoto = styled('img')(() => ({
    width: 320,
    height: 'auto'
}));
