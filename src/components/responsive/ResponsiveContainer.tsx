import React from 'react';
import { Container } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useResponsiveValue } from '../../utils/responsiveProps';

interface ResponsiveContainerProps {
    children: React.ReactNode;
    maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false;
    padding?: {
        xs?: number;
        sm?: number;
        md?: number;
        lg?: number;
        xl?: number;
    };
    margin?: {
        xs?: number;
        sm?: number;
        md?: number;
        lg?: number;
        xl?: number;
    };
}

export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
    children,
    maxWidth = 'xl',
    padding = { xs: 2, sm: 3, md: 4, lg: 5, xl: 6 },
    margin
}) => {
    const theme = useTheme();
    const responsivePadding = useResponsiveValue(padding);
    const responsiveMargin = useResponsiveValue(margin || {});

    return (
        <Container
            maxWidth={maxWidth}
            sx={{
                maxWidth: maxWidth ? theme.custom.contentMaxWidth[maxWidth] : 'none',
                px: responsivePadding,
                mx: responsiveMargin
            }}>
            {children}
        </Container>
    );
};
