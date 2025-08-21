import { useState, useEffect } from 'react';
import { useBreakpoints } from '../utils/breakpoints';

interface WindowDimensions {
    width: number;
    height: number;
    device: {
        isMobile: boolean;
        isTablet: boolean;
        isDesktop: boolean;
        isSmallMobile: boolean;
        isLargeMobile: boolean;
    };
}

export const useWindowDimensions = (): WindowDimensions => {
    const [windowDimensions, setWindowDimensions] = useState<{
        width: number;
        height: number;
    }>({
        width: typeof window !== 'undefined' ? window.innerWidth : 0,
        height: typeof window !== 'undefined' ? window.innerHeight : 0
    });

    const breakpoints = useBreakpoints();

    useEffect(() => {
        const handleResize = () => {
            setWindowDimensions({
                width: window.innerWidth,
                height: window.innerHeight
            });
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return {
        ...windowDimensions,
        device: breakpoints
    };
};
