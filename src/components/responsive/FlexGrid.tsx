import React from 'react';
import { Grid, GridProps } from '@mui/material';
import { useResponsiveValue, ResponsiveValue } from '../../utils/responsiveProps';

interface FlexGridProps {
    children: React.ReactNode;
    spacing?: ResponsiveValue<number> | number;
    gutter?: boolean;
}

interface FlexGridColProps extends GridProps {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    xsOffset?: number;
    smOffset?: number;
    mdOffset?: number;
    lgOffset?: number;
    xlOffset?: number;
}

const FlexGridCol: React.FC<FlexGridColProps> = ({
    xs = 12,
    sm,
    md,
    lg,
    xl,
    xsOffset = 0,
    smOffset,
    mdOffset,
    lgOffset,
    xlOffset,
    children,
    ...props
}) => {
    const getOffset = (breakpoint: 'xs' | 'sm' | 'md' | 'lg' | 'xl') => {
        const offsets = {
            xs: xsOffset,
            sm: smOffset || xsOffset,
            md: mdOffset || smOffset || xsOffset,
            lg: lgOffset || mdOffset || smOffset || xsOffset,
            xl: xlOffset || lgOffset || mdOffset || smOffset || xsOffset
        };
        return offsets[breakpoint];
    };

    return (
        <Grid
            item
            xs={xs}
            sm={sm || xs}
            md={md || sm || xs}
            lg={lg || md || sm || xs}
            xl={xl || lg || md || sm || xs}
            sx={{
                marginLeft: (theme) => ({
                    xs: theme.spacing(getOffset('xs')),
                    sm: theme.spacing(getOffset('sm')),
                    md: theme.spacing(getOffset('md')),
                    lg: theme.spacing(getOffset('lg')),
                    xl: theme.spacing(getOffset('xl'))
                })
            }}
            {...props}>
            {children}
        </Grid>
    );
};

export const FlexGrid: React.FC<FlexGridProps> & { Col: typeof FlexGridCol } = ({
    children,
    spacing = 2,
    gutter = true
}) => {
    const responsiveSpacing = useResponsiveValue(
        typeof spacing === 'number' ? { xs: spacing, sm: spacing, md: spacing, lg: spacing, xl: spacing } : spacing
    );

    return (
        <Grid
            container
            spacing={responsiveSpacing}
            sx={{
                ...(gutter && {
                    px: { xs: 2, sm: 3, md: 4, lg: 5, xl: 6 }
                })
            }}>
            {children}
        </Grid>
    );
};

FlexGrid.Col = FlexGridCol;
