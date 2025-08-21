import { useTheme } from '@mui/material/styles';
import { useMediaQuery } from '@mui/material';

type ResponsiveValue<T> = {
    xs?: T;
    sm?: T;
    md?: T;
    lg?: T;
    xl?: T;
};

export const useResponsiveValue = <T>(responsiveValue: ResponsiveValue<T>): T | undefined => {
    const theme = useTheme();

    const isXl = useMediaQuery(theme.breakpoints.up('xl'));
    const isLg = useMediaQuery(theme.breakpoints.up('lg'));
    const isMd = useMediaQuery(theme.breakpoints.up('md'));
    const isSm = useMediaQuery(theme.breakpoints.up('sm'));

    if (isXl && responsiveValue.xl !== undefined) return responsiveValue.xl;
    if (isLg && responsiveValue.lg !== undefined) return responsiveValue.lg;
    if (isMd && responsiveValue.md !== undefined) return responsiveValue.md;
    if (isSm && responsiveValue.sm !== undefined) return responsiveValue.sm;
    return responsiveValue.xs;
};

export const useResponsiveSpacing = (spacing: ResponsiveValue<number>) => {
    const theme = useTheme();
    const value = useResponsiveValue(spacing);
    return value ? theme.spacing(value) : 0;
};

export type { ResponsiveValue };
