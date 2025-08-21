'use client';

import React, { useState, useEffect } from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import InfoBar from './InfoBar';
import MenuBar from './MenuBar';
import LoadingScreen from '../shared/LoadingScreen';
import { getPersonalInfo, extractPersonalInfo } from '../../lib/contentful-api';
import { colors } from '../../styles/theme';

interface LayoutProps {
    children: React.ReactNode;
}

const INFOBAR_W = 290;
const MENURAIL_W = 80; // closed (narrow) rail width
const RAIL_OPEN_W = 250; // open rail width (matches the original feel)

const Layout: React.FC<LayoutProps> = ({ children }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [isMounted, setIsMounted] = useState(false);
    const [language, setLanguage] = useState<'en' | 'fr'>('en');

    // single source of truth: when true, the right rail widens (push-left effect)
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => setIsMounted(true), []);
    useEffect(() => {
        (async () => {
            try {
                const data = await getPersonalInfo();
                if (data) extractPersonalInfo(data);
            } catch (err) {
                console.error('Error fetching Contentful data:', err);
            }
        })();
    }, []);

    if (!isMounted) return null;

    if (isLoading && typeof window !== 'undefined' && window.location.pathname === '/') {
        return <LoadingScreen onComplete={() => setIsLoading(false)} duration={1000} name="Ben McLoughlin" />;
    }

    return (
        <OuterBox>
            <InnerBox
                style={
                    {
                        // animate the 3rd grid track (rail) width
                        ['--rail-w' as string]: menuOpen ? `${RAIL_OPEN_W}px` : `${MENURAIL_W}px`
                    } as { [key: string]: string }
                }>
                <InfoBarCol>
                    <InfoBar />
                </InfoBarCol>

                <MainCol>{children}</MainCol>

                <MenuRailCol>
                    {/* MenuBar controls 'menuOpen' (burger toggles it) */}
                    <MenuBar open={menuOpen} onOpenChange={setMenuOpen} lang={language} onLangChange={setLanguage} />
                </MenuRailCol>
            </InnerBox>
        </OuterBox>
    );
};

export default Layout;

// ---------------------------STYLED COMPONENTS-------------------------------------------//

const OuterBox = styled(Box)(() => ({
    '--frame-pad': 'clamp(15px, 5vw, 50px)',
    backgroundColor: colors.appBackground,
    minHeight: '100dvh',
    paddingInline: 'var(--frame-pad)',
    paddingBlock: 'var(--frame-pad)'
}));

/** Grid: [InfoBar | Main | MenuRail]; the rail width animates via --rail-w */
const InnerBox = styled(Box)(({ theme }) => ({
    maxWidth: 1440,
    margin: '0 auto',
    backgroundColor: colors.contentBackground,
    minHeight: 'calc(100dvh - (var(--frame-pad) * 2))',
    position: 'relative',
    boxShadow: '0 3px 8px 0 rgba(15, 15, 20, 0.2)',

    display: 'grid',
    gridTemplateColumns: `${INFOBAR_W}px 1fr var(--rail-w, ${MENURAIL_W}px)`,
    columnGap: 0,
    transition: 'grid-template-columns 350ms ease', // smooth push-left like the original

    [theme.breakpoints.down('lg')]: {
        gridTemplateColumns: '1fr'
    }
}));

/** Left column: sticky InfoBar (hidden on < lg). */
const InfoBarCol = styled(Box)(({ theme }) => ({
    display: 'block',
    position: 'sticky',
    top: 0,
    alignSelf: 'start',
    height: '100dvh',
    overflow: 'auto',

    [theme.breakpoints.down('lg')]: {
        display: 'none'
    },

    '&::-webkit-scrollbar': { width: 4 },
    '&::-webkit-scrollbar-thumb': { background: colors.primary, borderRadius: 2 }
}));

/** Center column: scroll container for page content. */
const MainCol = styled(Box)(({ theme }) => ({
    position: 'relative',
    minHeight: '100dvh',
    overflow: 'auto',

    '&::-webkit-scrollbar': { width: 4 },
    '&::-webkit-scrollbar-track': { background: 'rgba(30, 30, 40, 0.5)' },
    '&::-webkit-scrollbar-thumb': { background: colors.primary, borderRadius: 2 },

    [theme.breakpoints.down('lg')]: {
        gridColumn: '1 / -1',
        paddingTop: 70 // space for mobile burger if you show one
    }
}));

/** Right column: persistent rail container (desktop). MenuBar renders inside it. */
const MenuRailCol = styled(Box)(({ theme }) => ({
    display: 'block',
    position: 'sticky',
    top: 0,
    alignSelf: 'start',
    height: '100dvh',
    overflow: 'hidden',

    [theme.breakpoints.down('lg')]: {
        display: 'none'
    }
}));
