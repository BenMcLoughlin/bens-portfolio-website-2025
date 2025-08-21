'use client';

import React from 'react';
import { Typography, TypographyProps } from '@mui/material';
import { colors } from '../../styles/theme';

/*
===================================================================================================
BASE INTERFACE AND COMPONENT
===================================================================================================
*/
interface BaseTextProps extends Omit<TypographyProps, 'color'> {
    children: React.ReactNode;
    color?: 'primary' | 'secondary' | 'muted' | 'inherit';
    align?: 'left' | 'center' | 'right';
}

const BaseText: React.FC<BaseTextProps> = ({ children, color = 'inherit', align = 'left', sx, ...props }) => {
    const getColor = () => {
        switch (color) {
            case 'primary':
                return colors.primaryText;
            case 'secondary':
                return colors.secondaryText;
            case 'muted':
                return colors.mutedText;
            default:
                return 'inherit';
        }
    };

    return (
        <Typography
            sx={{
                color: getColor(),
                textAlign: align,
                ...sx
            }}
            {...props}>
            {children}
        </Typography>
    );
};

/*
===================================================================================================
DISPLAY COMPONENTS
===================================================================================================
*/
const DisplayHero: React.FC<BaseTextProps> = ({ sx, ...props }) => (
    <BaseText
        variant="h1"
        sx={{
            fontSize: { xs: '2rem', md: '2.5rem', lg: '3rem' },
            fontWeight: 700,
            lineHeight: 1.2,
            ...sx
        }}
        {...props}
    />
);

const DisplayLarge: React.FC<BaseTextProps> = ({ sx, ...props }) => (
    <BaseText
        variant="h2"
        sx={{
            fontSize: { xs: '1.75rem', md: '2rem', lg: '2.5rem' },
            fontWeight: 700,
            lineHeight: 1.2,
            ...sx
        }}
        {...props}
    />
);

const DisplayMedium: React.FC<BaseTextProps> = ({ sx, ...props }) => (
    <BaseText
        variant="h3"
        sx={{
            fontSize: { xs: '1.25rem', md: '1.5rem', lg: '2rem' },
            fontWeight: 500,
            lineHeight: 1.3,
            ...sx
        }}
        {...props}
    />
);

/*
===================================================================================================
HEADING COMPONENTS
===================================================================================================
*/
const HeadingSection: React.FC<BaseTextProps> = ({ sx, ...props }) => (
    <BaseText
        variant="h4"
        sx={{
            fontSize: { xs: '1.125rem', md: '1.25rem', lg: '1.5rem' },
            fontWeight: 600,
            lineHeight: 1.3,
            ...sx
        }}
        {...props}
    />
);

const HeadingCard: React.FC<BaseTextProps> = ({ sx, ...props }) => (
    <BaseText
        variant="h5"
        sx={{
            fontSize: { xs: '1rem', md: '1.125rem', lg: '1.25rem' },
            fontWeight: 600,
            lineHeight: 1.4,
            ...sx
        }}
        {...props}
    />
);

const HeadingSmall: React.FC<BaseTextProps> = ({ sx, ...props }) => (
    <BaseText
        variant="h6"
        sx={{
            fontSize: { xs: '0.875rem', md: '1rem' },
            fontWeight: 600,
            lineHeight: 1.4,
            ...sx
        }}
        {...props}
    />
);

/*
===================================================================================================
BODY COMPONENTS
===================================================================================================
*/
const BodyLarge: React.FC<BaseTextProps> = ({ sx, ...props }) => (
    <BaseText
        variant="body1"
        sx={{
            fontSize: '1rem',
            fontWeight: 400,
            lineHeight: 1.6,
            ...sx
        }}
        {...props}
    />
);

const BodyMedium: React.FC<BaseTextProps> = ({ sx, ...props }) => (
    <BaseText
        variant="body2"
        sx={{
            fontSize: '0.875rem',
            fontWeight: 400,
            lineHeight: 1.5,
            ...sx
        }}
        {...props}
    />
);

const BodySmall: React.FC<BaseTextProps> = ({ sx, color = 'secondary', ...props }) => (
    <BaseText
        variant="body2"
        color={color}
        sx={{
            fontSize: '0.75rem',
            fontWeight: 400,
            lineHeight: 1.5,
            ...sx
        }}
        {...props}
    />
);

/*
===================================================================================================
LABEL COMPONENTS
===================================================================================================
*/
const LabelBold: React.FC<BaseTextProps> = ({ sx, ...props }) => (
    <BaseText
        variant="body2"
        sx={{
            fontSize: '0.75rem',
            fontWeight: 600,
            lineHeight: 1.4,
            ...sx
        }}
        {...props}
    />
);

const LabelRegular: React.FC<BaseTextProps> = ({ sx, ...props }) => (
    <BaseText
        variant="body2"
        sx={{
            fontSize: '0.75rem',
            fontWeight: 400,
            lineHeight: 1.4,
            ...sx
        }}
        {...props}
    />
);

const LabelSubtle: React.FC<BaseTextProps> = ({ sx, color = 'secondary', ...props }) => (
    <BaseText
        variant="body2"
        color={color}
        sx={{
            fontSize: '0.75rem',
            fontWeight: 400,
            lineHeight: 1.4,
            ...sx
        }}
        {...props}
    />
);

/*
===================================================================================================
SPECIALIZED COMPONENTS
===================================================================================================
*/
const Code: React.FC<BaseTextProps> = ({ sx, ...props }) => (
    <BaseText
        variant="body1"
        sx={{
            fontFamily: 'Monaco, "Lucida Console", monospace',
            fontSize: '0.875rem',
            fontWeight: 400,
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            padding: '0.25rem 0.5rem',
            borderRadius: '4px',
            ...sx
        }}
        {...props}
    />
);

const Percentage: React.FC<BaseTextProps> = ({ sx, color = 'secondary', ...props }) => (
    <BaseText
        variant="body2"
        color={color}
        sx={{
            fontSize: '0.625rem',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            ...sx
        }}
        {...props}
    />
);

const Counter: React.FC<BaseTextProps> = ({ sx, ...props }) => (
    <BaseText
        variant="h2"
        sx={{
            fontSize: { xs: '1.5rem', md: '2rem', lg: '2.5rem' },
            fontWeight: 700,
            lineHeight: 1,
            ...sx
        }}
        {...props}
    />
);

const Price: React.FC<BaseTextProps> = ({ sx, ...props }) => (
    <BaseText
        variant="h3"
        sx={{
            fontSize: { xs: '1.25rem', md: '1.5rem', lg: '2rem' },
            fontWeight: 700,
            lineHeight: 1.2,
            ...sx
        }}
        {...props}
    />
);

const Button: React.FC<BaseTextProps> = ({ sx, ...props }) => (
    <BaseText
        variant="button"
        sx={{
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '1px',
            lineHeight: 1.4,
            ...sx
        }}
        {...props}
    />
);

const Footer: React.FC<BaseTextProps> = ({ sx, color = 'muted', ...props }) => (
    <BaseText
        variant="caption"
        color={color}
        sx={{
            fontSize: '0.75rem',
            fontWeight: 400,
            lineHeight: 1.4,
            ...sx
        }}
        {...props}
    />
);

const Link: React.FC<BaseTextProps & { href?: string }> = ({ sx, color = 'primary', ...props }) => (
    <BaseText
        component="a"
        color={color}
        sx={{
            fontSize: '0.875rem',
            fontWeight: 400,
            textDecoration: 'none',
            cursor: 'pointer',
            transition: 'all 0.2s ease-in-out',
            '&:hover': {
                textDecoration: 'underline',
                opacity: 0.8
            },
            ...sx
        }}
        {...props}
    />
);

/*
===================================================================================================
MAIN TEXT COMPONENT WITH COMPOUND PATTERN
===================================================================================================
*/
const Text = {
    // Display
    DisplayHero,
    DisplayLarge,
    DisplayMedium,

    // Headings
    HeadingSection,
    HeadingCard,
    HeadingSmall,

    // Body
    BodyLarge,
    BodyMedium,
    BodySmall,

    // Labels
    LabelBold,
    LabelRegular,
    LabelSubtle,

    // Specialized
    Code,
    Percentage,
    Counter,
    Price,
    Button,
    Footer,
    Link
};

export default Text;
export type { BaseTextProps };
