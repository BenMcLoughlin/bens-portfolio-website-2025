import { useBreakpoints } from '../utils/breakpoints';

interface ResponsiveImageSources {
    mobile?: string;
    tablet?: string;
    desktop?: string;
    fallback: string;
}

export const useResponsiveImage = (sources: ResponsiveImageSources): string => {
    const { isMobile, isTablet, isDesktop } = useBreakpoints();

    if (isDesktop && sources.desktop) return sources.desktop;
    if (isTablet && sources.tablet) return sources.tablet;
    if (isMobile && sources.mobile) return sources.mobile;

    return sources.fallback;
};
