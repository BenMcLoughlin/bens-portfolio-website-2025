'use client';

import React, { useState, useEffect } from 'react';
import { Box, LinearProgress } from '@mui/material';
import { styled } from '@mui/material/styles';
import { motion, AnimatePresence } from 'framer-motion';
import { colors } from '../../styles/theme';
import Text from './Text';

interface LoadingScreenProps {
    onComplete: () => void;
    duration?: number;
    name?: string;
}

export default function LoadingScreen({ onComplete, duration = 1000, name = 'Ben McLoughlin' }: LoadingScreenProps) {
    const [progress, setProgress] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prevProgress) => {
                const increment = 100 / (duration / 50);
                const newProgress = prevProgress + increment;

                if (newProgress >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        setIsVisible(false);
                        setTimeout(onComplete, 500);
                    }, 200);
                    return 100;
                }

                return newProgress;
            });
        }, 50);

        return () => clearInterval(interval);
    }, [duration, onComplete]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
                    <LoadingContainer>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}>
                            <LoadingText>{name}</LoadingText>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            style={{ width: '300px' }}>
                            <StyledLinearProgress variant="determinate" value={progress} />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.6 }}>
                            <PercentageText>{Math.round(progress)} %</PercentageText>
                        </motion.div>
                    </LoadingContainer>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

// ---------------------------STYLED COMPONENTS-------------------------------------------//

const LoadingContainer = styled(Box)({
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: colors.sidebarBackground,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999
});

const StyledLinearProgress = styled(LinearProgress)({
    width: '300px',
    height: '4px',
    borderRadius: '2px',
    backgroundColor: colors.mutedText,
    '& .MuiLinearProgress-bar': {
        backgroundColor: colors.primary,
        borderRadius: '2px'
    }
});

const LoadingText = styled(Text.DisplayMedium)({
    color: colors.primaryText,
    marginBottom: '40px',
    letterSpacing: '2px'
});

const PercentageText = styled(Text.Percentage)({
    marginTop: '20px'
});
