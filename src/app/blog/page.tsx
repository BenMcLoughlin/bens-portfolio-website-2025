'use client';

import React from 'react';
import { Box, Typography } from '@mui/material';
import Layout from '../../components/layout/Layout';
import { colors } from '../../styles/theme';

const BlogPage = () => {
    return (
        <Layout>
            <Box
                sx={{
                    padding: '60px 0',
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                <Typography
                    variant="h1"
                    sx={{
                        fontSize: '48px',
                        fontWeight: 700,
                        color: colors.primaryText,
                        marginBottom: '20px',
                        textAlign: 'center'
                    }}>
                    Blog
                </Typography>
                <Typography
                    variant="body1"
                    sx={{
                        fontSize: '18px',
                        color: colors.secondaryText,
                        textAlign: 'center',
                        maxWidth: '600px',
                        lineHeight: 1.6
                    }}>
                    Welcome to my blog. This page is coming soon with articles about web development, design, and
                    technology.
                </Typography>
            </Box>
        </Layout>
    );
};

export default BlogPage;
