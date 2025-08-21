'use client';

import React from 'react';
import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { motion, easeOut } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { stats } from '../../content';
import Text from '../shared/Text';

export const StatsSection = () => {
    const [ref, inView] = useInView({
        threshold: 0.3,
        triggerOnce: true
    });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: easeOut
            }
        }
    };

    return (
        <motion.div ref={ref} variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
                {stats.map((stat, index) => (
                    <motion.div key={index} variants={itemVariants}>
                        <StatBox>
                            <Text.BodyLarge
                                component="span"
                                sx={{ color: 'primary.main', fontSize: '22px', fontWeight: 600 }}>
                                {inView && <CountUp start={0} end={stat.value} duration={2.5} delay={index * 0.2} />}
                                {stat.suffix && (
                                    <Typography component="span" sx={{ color: 'primary.main' }}>
                                        {stat.suffix}
                                    </Typography>
                                )}
                            </Text.BodyLarge>
                            <Text.BodySmall color="primary">{stat.label}</Text.BodySmall>
                        </StatBox>
                    </motion.div>
                ))}
            </Box>
        </motion.div>
    );
};

// ---------------------------STYLED COMPONENTS-------------------------------------------//

const StatBox = styled(Box)({
    textAlign: 'center',
    padding: '20px',
    minWidth: '120px'
});
