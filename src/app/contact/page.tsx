'use client';

import React, { useState } from 'react';
import { Box, Typography, Container, Card, CardContent, TextField, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import MessageIcon from '@mui/icons-material/Message';
import CheckIcon from '@mui/icons-material/Check';
import { contactInfo } from '../../content';
import { colors } from '../../styles/theme';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [showSuccess, setShowSuccess] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send the form data to your backend
        console.log('Form submitted:', formData);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 5000);
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <Box component="main" sx={{ flexGrow: 1, overflow: 'hidden' }}>
            {/* Contact Information Section */}
            <Container sx={{ py: 4 }}>
                <SectionTitle>Contact information</SectionTitle>
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 4, mb: 6 }}>
                    {contactInfo.map((section) => (
                        <ContactCard key={section.title}>
                            <CardContent sx={{ p: '15px' }}>
                                <ContactInfoList>
                                    {section.items.map((item) => (
                                        <li key={item.label}>
                                            <Typography component="h6">{item.label}</Typography>
                                            <Typography component="span">{item.value}</Typography>
                                        </li>
                                    ))}
                                </ContactInfoList>
                            </CardContent>
                        </ContactCard>
                    ))}
                </Box>

                {/* Contact Form Section */}
                <SectionTitle>Get in touch</SectionTitle>
                <ContactForm>
                    <Box component="form" onSubmit={handleSubmit}>
                        <FormField>
                            <PersonIcon className="form-icon" />
                            <StyledTextField
                                fullWidth
                                name="name"
                                placeholder="Name"
                                value={formData.name}
                                onChange={handleInputChange}
                                required
                            />
                        </FormField>

                        <FormField>
                            <EmailIcon className="form-icon" />
                            <StyledTextField
                                fullWidth
                                name="email"
                                type="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleInputChange}
                                required
                            />
                        </FormField>

                        <FormField>
                            <MessageIcon className="form-icon" />
                            <StyledTextField
                                fullWidth
                                name="message"
                                multiline
                                rows={6}
                                placeholder="Message"
                                value={formData.message}
                                onChange={handleInputChange}
                                required
                                sx={{
                                    '& .MuiInputBase-root': {
                                        alignItems: 'flex-start'
                                    },
                                    '& .form-icon': {
                                        top: 20
                                    }
                                }}
                            />
                        </FormField>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <SubmitButton type="submit">Send message</SubmitButton>
                            {showSuccess && (
                                <SuccessMessage>
                                    Success <CheckIcon sx={{ fontSize: 16 }} />
                                </SuccessMessage>
                            )}
                        </Box>
                    </Box>
                </ContactForm>
            </Container>

            {/* Brands Section */}
            <Container sx={{ mt: 8 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
                    {[1, 2, 3, 1].map((brand, index) => (
                        <Box
                            key={index}
                            component="img"
                            src={`/images/brands/${brand}.png`}
                            alt={`Brand ${brand}`}
                            sx={{
                                width: 120,
                                height: 120,
                                opacity: 0.6,
                                transition: '0.4s ease-in-out',
                                '&:hover': {
                                    opacity: 1
                                }
                            }}
                        />
                    ))}
                </Box>
            </Container>

            {/* Footer */}
            <Container sx={{ mt: 8 }}>
                <Box
                    component="footer"
                    sx={{
                        width: '100%',
                        padding: '17px 30px 7px',
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        background: `linear-gradient(159deg, ${colors.cardBackground} 0%, ${colors.cardBackgroundAlt} 100%)`,
                        boxShadow: '0 1px 4px 0 rgba(15, 15, 20, 0.1)',
                        fontSize: '11px',
                        color: colors.secondaryText,
                        '& div': {
                            marginBottom: '10px'
                        },
                        '& a': {
                            transition: '0.2s ease-in-out',
                            '&:hover': {
                                color: colors.primaryText
                            }
                        }
                    }}>
                    <Box>© 2020 Artur Carter</Box>
                    <Box>
                        Template author:{' '}
                        <Box component="a" href="https://themeforest.net/user/millerdigitaldesign" target="_blank">
                            Nazar Miller
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}

// ---------------------------STYLED COMPONENTS-------------------------------------------//

const ContactCard = styled(Card)(({ theme }) => ({
    background: theme.gradients.card,
    boxShadow: '0 3px 8px 0 rgba(15, 15, 20, 0.2)',
    marginBottom: 30
}));

const ContactForm = styled(Card)(({ theme }) => ({
    background: theme.gradients.card,
    boxShadow: '0 3px 8px 0 rgba(15, 15, 20, 0.2)',
    padding: 30
}));

const SectionTitle = styled(Typography)({
    fontSize: '17px',
    fontWeight: 600,
    color: colors.primaryText,
    marginBottom: 30
});

const ContactInfoList = styled('ul')({
    listStyle: 'none',
    padding: 0,
    margin: 0,
    '& li': {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 5,
        '& h6': {
            fontSize: '12px',
            fontWeight: 600,
            color: colors.primaryText,
            margin: 0
        },
        '& span': {
            fontSize: '12px',
            color: colors.secondaryText
        }
    }
});

const StyledTextField = styled(TextField)({
    marginBottom: 20,
    '& .MuiInputBase-root': {
        backgroundColor: 'transparent',
        border: `1px solid ${colors.mutedText}`,
        borderRadius: 0,
        color: colors.primaryText,
        fontSize: '12px',
        '&:hover': {
            borderColor: colors.primary
        },
        '&.Mui-focused': {
            borderColor: colors.primary
        }
    },
    '& .MuiInputBase-input': {
        padding: '15px',
        '&::placeholder': {
            color: colors.secondaryText,
            opacity: 1
        }
    },
    '& .MuiOutlinedInput-notchedOutline': {
        border: 'none'
    },
    '& .MuiInputLabel-root': {
        display: 'none'
    }
});

const FormField = styled(Box)({
    position: 'relative',
    marginBottom: 20,
    '& .form-icon': {
        position: 'absolute',
        left: 15,
        top: '50%',
        transform: 'translateY(-50%)',
        color: colors.secondaryText,
        fontSize: '14px',
        zIndex: 1
    },
    '& .MuiInputBase-input': {
        paddingLeft: '45px'
    }
});

const SubmitButton = styled(Button)({
    height: '45px',
    padding: '0 35px',
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '1.5px',
    fontWeight: 600,
    backgroundColor: colors.primary,
    color: colors.contentBackground,
    border: 'none',
    borderRadius: 0,
    '&:hover': {
        backgroundColor: '#e6ac00',
        transform: 'translateY(-2px)'
    }
});

const SuccessMessage = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    color: '#4caf50',
    fontSize: '12px',
    fontWeight: 600,
    marginTop: 15
});
