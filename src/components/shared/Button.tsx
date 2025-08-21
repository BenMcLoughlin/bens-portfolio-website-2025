'use client';

import React from 'react';
import { Button as MuiButton, ButtonProps as MuiButtonProps } from '@mui/material';
import { colors } from '../../styles/theme';

/*
===================================================================================================
BASE INTERFACE AND COMPONENT
===================================================================================================
*/
interface ButtonProps extends Omit<MuiButtonProps, 'variant' | 'color'> {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'download';
    size?: 'small' | 'medium' | 'large';
    fullWidth?: boolean;
    disabled?: boolean;
    href?: string;
    download?: boolean | string;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', size = 'medium', sx, ...props }) => {
    const getVariantStyles = () => {
        switch (variant) {
            case 'primary':
                return {
                    backgroundColor: colors.primary,
                    color: colors.darkText,
                    '&:hover': {
                        backgroundColor: colors.primary,
                        opacity: 0.9
                    }
                };
            case 'secondary':
                return {
                    backgroundColor: colors.secondaryText,
                    color: colors.contentBackground,
                    '&:hover': {
                        backgroundColor: colors.secondaryText,
                        opacity: 0.9
                    }
                };
            case 'outline':
                return {
                    backgroundColor: 'transparent',
                    color: colors.primary,
                    border: `1px solid ${colors.primary}`,
                    '&:hover': {
                        backgroundColor: colors.primary,
                        color: colors.darkText
                    }
                };
            case 'ghost':
                return {
                    backgroundColor: 'transparent',
                    color: colors.secondaryText,
                    '&:hover': {
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        color: colors.darkText
                    }
                };
            case 'download':
                return {
                    backgroundColor: colors.primary,
                    color: colors.darkText,
                    textTransform: 'uppercase' as const,
                    letterSpacing: '1.5px',
                    fontSize: '10px',
                    fontWeight: 600,
                    height: 40,
                    px: 3,
                    '&:hover': {
                        backgroundColor: colors.primary,
                        opacity: 0.9
                    }
                };
            default:
                return {};
        }
    };

    const getSizeStyles = () => {
        switch (size) {
            case 'small':
                return {
                    height: 32,
                    px: 2,
                    fontSize: '0.75rem'
                };
            case 'medium':
                return {
                    height: 40,
                    px: 3,
                    fontSize: '0.875rem'
                };
            case 'large':
                return {
                    height: 48,
                    px: 4,
                    fontSize: '1rem'
                };
            default:
                return {};
        }
    };

    return (
        <MuiButton
            variant="contained"
            sx={{
                borderRadius: '4px',
                textTransform: 'none' as const,
                fontWeight: 500,
                transition: 'all 0.2s ease-in-out',
                boxShadow: 'none',
                '&:hover': {
                    boxShadow: 'none'
                },
                ...getVariantStyles(),
                ...(variant !== 'download' ? getSizeStyles() : {}),
                ...sx
            }}
            {...props}>
            {children}
        </MuiButton>
    );
};

/*
===================================================================================================
BUTTON VARIANTS
===================================================================================================
*/
const Primary: React.FC<ButtonProps> = (props) => <Button variant="primary" {...props} />;

const Secondary: React.FC<ButtonProps> = (props) => <Button variant="secondary" {...props} />;

const Outline: React.FC<ButtonProps> = (props) => <Button variant="outline" {...props} />;

const Ghost: React.FC<ButtonProps> = (props) => <Button variant="ghost" {...props} />;

const Download: React.FC<ButtonProps> = (props) => <Button variant="download" {...props} />;

/*
===================================================================================================
MAIN BUTTON COMPONENT WITH COMPOUND PATTERN
===================================================================================================
*/
const ButtonComponent = {
    Primary,
    Secondary,
    Outline,
    Ghost,
    Download
};

export default ButtonComponent;
export type { ButtonProps };
