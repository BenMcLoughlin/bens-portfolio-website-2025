'use client';

import React from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { colors } from '../../styles/theme';

type Lang = 'en' | 'fr';

interface MenuBarProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    lang: Lang;
    onLangChange: (lang: Lang) => void;
}

const menuItems = [
    { label: 'HOME', href: '/' },
    { label: 'PROJECTS', href: '/projects' },
    { label: 'HISTORY', href: '/history' },
    { label: 'CONTACT', href: '/contact' },
    { label: 'BLOG', href: '/blog' },
    { label: 'ONEPAGE', href: '/onepage' }
];

export default function MenuBar({ open, onOpenChange, lang, onLangChange }: MenuBarProps) {
    const rawPathname = usePathname();
    const pathname = rawPathname ?? '/';

    // Match a menu item — exact for '/', prefix for all others
    const matchItem = (href: string) =>
        href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');

    const currentTitle = menuItems.find((i) => matchItem(i.href))?.label ?? 'HOME';

    return (
        <Rail data-open={open}>
            <Header>
                <Burger
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    data-active={!open ? '' : undefined}
                    onClick={() => onOpenChange(!open)}>
                    <span />
                </Burger>
            </Header>

            {/* vertical page title (hidden when open) */}
            <CurrentPage data-hidden={open ? '' : undefined}>{currentTitle}</CurrentPage>

            <ScrollFrame>
                <Nav>
                    <List data-animate={open ? '' : undefined}>
                        {menuItems.map((item, idx) => (
                            <Item key={item.label} style={{ ['--delay' as string]: `${0.05 + idx * 0.05}s` }}>
                                <Link href={item.href} style={{ textDecoration: 'none' }}>
                                    <ItemLink data-current={matchItem(item.href) ? '' : undefined}>
                                        {item.label}
                                    </ItemLink>
                                </Link>
                            </Item>
                        ))}
                    </List>
                </Nav>
                <LangBlock>
                    <LangDot data-active={lang === 'fr' ? '' : undefined} onClick={() => onLangChange('fr')}>
                        FR
                    </LangDot>
                    <LangDot data-active={lang === 'en' ? '' : undefined} onClick={() => onLangChange('en')}>
                        EN
                    </LangDot>
                </LangBlock>
            </ScrollFrame>
        </Rail>
    );
}

/* =========================
   Rail
   ========================= */

const Rail = styled(Box)({
    height: '95dvh',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    background: colors.sidebarBackground,
    boxShadow: '0 3px 8px rgba(15,15,20,0.2)',
    overflow: 'hidden',
    // when open, the parent Layout widens the grid track; here we just animate internals
    transition: 'background 250ms ease'
});

const Header = styled(Box)({
    height: 80,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    background: colors.cardBackground,
    position: 'relative'
});

const Burger = styled(Box)({
    width: 60,
    height: 60,
    display: 'grid',
    placeItems: 'center',
    cursor: 'pointer',
    background: colors.cardBackground,
    position: 'relative',
    margin: '10px 0 10px 10px',

    '& span, & span::before, & span::after': {
        content: '""',
        display: 'block',
        width: 18,
        height: 2,
        background: colors.secondaryText,
        borderRadius: 1,
        position: 'relative' as const
    },
    '& span::before': { position: 'absolute', top: -6 },
    '& span::after': { position: 'absolute', top: 6 },

    '&:hover span, &:hover span::before, &:hover span::after': {
        background: colors.primaryText
    },

    '&[data-active]': {
        '& span, & span::before, & span::after': {
            transition: 'transform .5s ease, background .5s ease, opacity .5s ease'
        }
    },

    '&[data-active] span': { transform: 'rotate(0deg)' }, // closed → hamburger
    '&:not([data-active]) span': {
        transform: 'rotate(45deg)',
        transition: 'none'
    }, // open → X
    '&:not([data-active]) span::before': {
        transform: 'translateY(6px) rotate(-90deg)',
        transition: 'none'
    },
    '&:not([data-active]) span::after': {
        transform: 'translateY(-6px) rotate(-90deg)',
        transition: 'none'
    }
});

const CurrentPage = styled(Box)({
    position: 'absolute',
    top: 200,
    left: -62,
    width: 200,
    transform: 'rotate(90deg)',
    textTransform: 'uppercase',
    fontSize: 11,
    letterSpacing: '1px',
    fontWeight: 600,
    color: colors.primaryText,
    opacity: 1,
    transition: 'opacity .5s ease',
    '&[data-hidden]': { opacity: 0 }
});

/* =========================
   Scrollable frame + nav
   ========================= */

const ScrollFrame = styled(Box)({
    position: 'relative',
    flex: 1,
    overflow: 'hidden'
});

const Nav = styled('nav')({
    position: 'relative',
    height: '100%',
    display: 'flex',
    alignItems: 'center'
});

const List = styled('ul')({
    width: '100%',
    padding: 0,
    margin: '0 0 60px',
    listStyle: 'none',
    // animate items only when rail is open
    '&[data-animate] li': {
        opacity: 1,
        transform: 'translateX(0)'
    }
});

const Item = styled('li')({
    width: '100%',
    position: 'relative',
    opacity: 0,
    transform: 'translateX(60px)',
    transition: 'transform .45s ease, opacity .45s ease',
    transitionDelay: 'var(--delay, 0s)'
});

const ItemLink = styled('span')({
    display: 'inline-block',
    width: '100%',
    padding: '7px 30px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    fontSize: 12,
    fontWeight: 600,
    color: colors.secondaryText,
    transition: 'color .2s ease, text-shadow .2s ease',
    cursor: 'pointer',
    '&:hover': { color: colors.primaryText, textShadow: `0 0 10px ${colors.primary}` },
    '&[data-current]': { color: colors.primaryText, textShadow: `0 0 10px ${colors.primary}` }
});

/* =========================
   Language (absolute bottom)
   ========================= */

const LangBlock = styled('ul')({
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    padding: '30px 26px',
    margin: 0,
    listStyle: 'none',
    background: colors.cardBackground,
    boxShadow: '0 -1px 4px rgba(15,15,20,0.1)'
});

const LangDot = styled('li')({
    height: 25,
    width: 25,
    borderRadius: '50%',
    marginBottom: 10,
    display: 'grid',
    placeItems: 'center',
    fontSize: 10,
    fontWeight: 600,
    background: colors.contentBackground,
    boxShadow: 'inset 0 3px 8px rgba(15,15,20,0.2)',
    color: colors.primaryText,
    cursor: 'pointer',
    transition: 'all .5s ease',
    '&[data-active]': {
        background: colors.primary,
        color: colors.contentBackground,
        boxShadow: '0 3px 8px rgba(15,15,20,0.2)'
    },
    '&:last-child': { marginBottom: 0 }
});
