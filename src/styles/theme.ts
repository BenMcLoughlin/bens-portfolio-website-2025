import { createTheme } from '@mui/material/styles';

export const colors = {
    primary: '#FFC107',
    primaryHover: '#e6ac00',
    success: '#4caf50',
    appBackground: '#191923',
    contentBackground: '#1e1e28',
    sidebarBackground: '#20202a',
    primaryText: '#fafafc',
    secondaryText: '#8c8c8e',
    darkText: '#202029',
    mutedText: '#646466',
    cardBackground: '#2d2d3a',
    cardBackgroundAlt: '#2b2b35',
    darkBackground: '#191923',
    overlayDark: 'rgba(30, 30, 40, 0.93)',
    overlayMedium: 'rgba(30, 30, 40, 0.96)',
    overlayLight: 'rgba(30, 30, 40, 0.99)',
    headerGradientStart: 'rgba(37, 37, 50, 0.98)',
    headerGradientEnd: 'rgba(35, 35, 45, 0.98)',
    bannerOverlayStart: 'rgba(45, 45, 58, 0.9)',
    bannerOverlayMid: 'rgba(45, 45, 58, 0.7)',
    bannerOverlayEnd: 'rgba(43, 43, 53, 0.7)',
    portfolioOverlayStart: 'rgba(45, 45, 58, 0.98)',
    portfolioOverlayEnd: 'rgba(43, 43, 53, 0.98)',
    surfaceDeep: '#0d0d14',
    surfaceCard: '#15151f',
    subtleText: '#cccccc',
    dotInactive: '#444444',
    subtleBorder: 'rgba(255,255,255,0.07)',
    navButtonBg: 'rgba(0,0,0,0.5)',
    navButtonHover: 'rgba(0,0,0,0.8)'
};

const gradients = {
    card: `linear-gradient(159deg, ${colors.cardBackground} 0%, ${colors.cardBackgroundAlt} 100%)`,
    header: `linear-gradient(159deg, ${colors.headerGradientStart} 0%, ${colors.headerGradientEnd} 100%)`,
    bannerOverlay: `linear-gradient(90deg, ${colors.bannerOverlayStart} 15%, ${colors.bannerOverlayMid} 50%, ${colors.bannerOverlayEnd} 100%)`,
    bannerSideOverlay: `linear-gradient(90deg, ${colors.bannerOverlayStart} 15%, ${colors.bannerOverlayMid} 50%, rgba(43, 43, 53, 0) 100%)`,
    topBackground: `linear-gradient(180deg, ${colors.overlayDark} 0%, ${colors.overlayMedium} 70%, ${colors.overlayLight} 80%, ${colors.contentBackground} 100%)`,
    portfolioOverlay: `linear-gradient(159deg, ${colors.portfolioOverlayStart} 0%, ${colors.portfolioOverlayEnd} 100%)`,
    portfolioHover: `linear-gradient(159deg, rgba(45, 45, 58, 0.88) 0%, rgba(43, 43, 53, 0.88) 100%)`
};

const breakpoints = {
    values: {
        xs: 0,
        sm: 544,
        md: 736,
        lg: 960,
        xl: 1168
    }
};

const contentMaxWidth = {
    xs: '100%',
    sm: '544px',
    md: '736px',
    lg: '960px',
    xl: '1168px'
};

declare module '@mui/material/styles' {
    interface Theme {
        colors: typeof colors;
        gradients: typeof gradients;
        custom: {
            contentMaxWidth: typeof contentMaxWidth;
            breakpoints: typeof breakpoints.values;
        };
    }
    interface ThemeOptions {
        colors?: typeof colors;
        gradients?: typeof gradients;
        custom?: {
            contentMaxWidth?: typeof contentMaxWidth;
            breakpoints?: typeof breakpoints.values;
        };
    }
}

const theme = createTheme({
    breakpoints,
    palette: {
        mode: 'dark',
        primary: {
            main: colors.primary
        },
        secondary: {
            main: colors.secondaryText
        },
        background: {
            default: colors.contentBackground,
            paper: colors.sidebarBackground
        },
        text: {
            primary: colors.primaryText,
            secondary: colors.secondaryText
        },
        grey: {
            100: colors.primaryText,
            200: colors.secondaryText,
            300: colors.mutedText,
            400: colors.cardBackground,
            500: colors.cardBackgroundAlt,
            600: colors.sidebarBackground,
            700: colors.contentBackground,
            800: colors.darkBackground,
            900: colors.appBackground
        }
    },
    spacing: 8,
    typography: {
        fontFamily: 'var(--font-poppins)',
        fontSize: 12,
        h1: {
            fontSize: '2.5rem',
            fontWeight: 800,
            color: colors.primaryText,
            '@media (max-width:736px)': {
                fontSize: '2rem'
            }
        },
        h2: {
            fontSize: '2rem',
            fontWeight: 700,
            color: colors.primaryText,
            '@media (max-width:736px)': {
                fontSize: '1.75rem'
            }
        },
        h4: {
            fontSize: '17px',
            fontWeight: 600,
            color: colors.primaryText
        },
        h5: {
            fontSize: '14px',
            fontWeight: 600,
            color: colors.primaryText
        },
        h6: {
            fontSize: '12px',
            fontWeight: 400,
            color: colors.primaryText
        },
        body1: {
            fontSize: '1rem',
            fontWeight: 300,
            letterSpacing: '0.5px',
            color: colors.secondaryText,
            '@media (max-width:736px)': {
                fontSize: '0.875rem'
            }
        },
        body2: {
            fontSize: '11px',
            fontWeight: 300,
            color: colors.secondaryText
        }
    },
    colors,
    gradients,
    custom: {
        contentMaxWidth,
        breakpoints: breakpoints.values
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'uppercase',
                    fontWeight: 600,
                    letterSpacing: '1.5px',
                    boxShadow: '0 1px 4px 0 rgba(15, 15, 20, 0.1)',
                    transition: '0.4s ease-in-out',
                    minHeight: 44,
                    '@media (min-width: 960px)': {
                        minHeight: 36
                    },
                    '&:hover': {
                        transform: 'translateY(-2px)'
                    }
                },
                contained: {
                    background: colors.primary,
                    color: '#20202a',
                    '&:hover': {
                        background: colors.primary,
                        transform: 'translateY(-2px)'
                    }
                }
            }
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    background: gradients.card,
                    boxShadow: '0 3px 8px 0 rgba(15, 15, 20, 0.2)',
                    transition: '0.55s ease-in-out'
                }
            }
        },
        MuiContainer: {
            styleOverrides: {
                root: {
                    maxWidth: 'none !important',
                    paddingLeft: 16,
                    paddingRight: 16,
                    '@media (min-width: 544px)': {
                        paddingLeft: 24,
                        paddingRight: 24
                    },
                    '@media (min-width: 960px)': {
                        paddingLeft: 32,
                        paddingRight: 32
                    }
                }
            }
        },
        MuiLink: {
            styleOverrides: {
                root: {
                    color: colors.secondaryText,
                    textDecoration: 'none',
                    transition: '0.4s ease-in-out',
                    '&:hover': {
                        color: colors.primaryText,
                        textShadow: '0 0 3px rgba(250, 250, 252, 0.4)'
                    }
                }
            }
        },
        MuiRating: {
            styleOverrides: {
                root: {
                    color: colors.primary
                },
                iconEmpty: {
                    color: 'rgba(43, 43, 53, 0.98)'
                }
            }
        }
    }
});

export default theme;
