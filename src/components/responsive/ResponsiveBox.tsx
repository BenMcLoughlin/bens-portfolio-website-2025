import React from 'react';
import { Box, BoxProps } from '@mui/material';
import { useResponsiveValue, useResponsiveSpacing, ResponsiveValue } from '../../utils/responsiveProps';

type ResponsiveSpacing = {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
};

interface ResponsiveBoxProps extends Omit<BoxProps, 'p' | 'm' | 'pt' | 'pb' | 'pl' | 'pr' | 'mt' | 'mb' | 'ml' | 'mr'> {
    p?: ResponsiveSpacing;
    m?: ResponsiveSpacing;
    pt?: ResponsiveSpacing;
    pb?: ResponsiveSpacing;
    pl?: ResponsiveSpacing;
    pr?: ResponsiveSpacing;
    mt?: ResponsiveSpacing;
    mb?: ResponsiveSpacing;
    ml?: ResponsiveSpacing;
    mr?: ResponsiveSpacing;
    display?: ResponsiveValue<string>;
}

export const ResponsiveBox: React.FC<ResponsiveBoxProps> = ({
    p,
    m,
    pt,
    pb,
    pl,
    pr,
    mt,
    mb,
    ml,
    mr,
    display,
    children,
    ...props
}) => {
    const padding = useResponsiveSpacing(p || {});
    const margin = useResponsiveSpacing(m || {});
    const paddingTop = useResponsiveSpacing(pt || {});
    const paddingBottom = useResponsiveSpacing(pb || {});
    const paddingLeft = useResponsiveSpacing(pl || {});
    const paddingRight = useResponsiveSpacing(pr || {});
    const marginTop = useResponsiveSpacing(mt || {});
    const marginBottom = useResponsiveSpacing(mb || {});
    const marginLeft = useResponsiveSpacing(ml || {});
    const marginRight = useResponsiveSpacing(mr || {});
    const responsiveDisplay = useResponsiveValue(display || {});

    return (
        <Box
            sx={{
                p: padding,
                m: margin,
                pt: paddingTop,
                pb: paddingBottom,
                pl: paddingLeft,
                pr: paddingRight,
                mt: marginTop,
                mb: marginBottom,
                ml: marginLeft,
                mr: marginRight,
                display: responsiveDisplay
            }}
            {...props}>
            {children}
        </Box>
    );
};
