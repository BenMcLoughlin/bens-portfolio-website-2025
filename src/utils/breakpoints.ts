import { useTheme } from '@mui/material/styles';
import { useMediaQuery } from '@mui/material';

export const useBreakpoints = () => {
    const theme = useTheme();

    return {
        isMobile: useMediaQuery(theme.breakpoints.down('md')),
        isTablet: useMediaQuery(theme.breakpoints.between('md', 'lg')),
        isDesktop: useMediaQuery(theme.breakpoints.up('lg')),
        isSmallMobile: useMediaQuery(theme.breakpoints.down('sm')),
        isLargeMobile: useMediaQuery(theme.breakpoints.between('sm', 'md')),
        isSmallDesktop: useMediaQuery(theme.breakpoints.between('lg', 'xl')),
        isLargeDesktop: useMediaQuery(theme.breakpoints.up('xl'))
    };
};

export const getBreakpointValue = (breakpoint: 'xs' | 'sm' | 'md' | 'lg' | 'xl') => {
    const breakpoints = {
        xs: 0,
        sm: 544,
        md: 736,
        lg: 960,
        xl: 1168
    };
    return breakpoints[breakpoint];
};
