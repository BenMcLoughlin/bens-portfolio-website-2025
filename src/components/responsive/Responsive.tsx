import React from 'react';
import { useBreakpoints } from '@/utils/breakpoints';

interface ResponsiveProps {
    children: React.ReactNode;
    min?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    max?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    only?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

export const Responsive: React.FC<ResponsiveProps> = ({ children, min, max, only }) => {
    const { isMobile, isTablet, isDesktop, isSmallMobile, isLargeMobile } = useBreakpoints();

    const shouldRender = () => {
        if (only) {
            switch (only) {
                case 'xs':
                    return isSmallMobile;
                case 'sm':
                    return isLargeMobile;
                case 'md':
                    return isTablet;
                case 'lg':
                case 'xl':
                    return isDesktop;
                default:
                    return false;
            }
        }

        if (min && max) {
            const breakpointOrder = ['xs', 'sm', 'md', 'lg', 'xl'];
            const minIndex = breakpointOrder.indexOf(min);
            const maxIndex = breakpointOrder.indexOf(max);

            if (minIndex <= 0 && maxIndex >= 2) return isMobile || isTablet;
            if (minIndex <= 2 && maxIndex >= 4) return isTablet || isDesktop;
        }

        if (min) {
            switch (min) {
                case 'xs':
                    return true;
                case 'sm':
                    return !isSmallMobile;
                case 'md':
                    return isTablet || isDesktop;
                case 'lg':
                case 'xl':
                    return isDesktop;
                default:
                    return true;
            }
        }

        if (max) {
            switch (max) {
                case 'xs':
                    return isSmallMobile;
                case 'sm':
                    return isMobile;
                case 'md':
                    return isMobile || isTablet;
                case 'lg':
                case 'xl':
                    return true;
                default:
                    return true;
            }
        }

        return true;
    };

    return shouldRender() ? <>{children}</> : null;
};
