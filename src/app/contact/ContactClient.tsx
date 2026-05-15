'use client';

import React, { useState } from 'react';
import { Box, Container, Card, CardContent, TextField, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import MessageIcon from '@mui/icons-material/Message';
import CheckIcon from '@mui/icons-material/Check';
import Text from '@/components/shared/Text';
import { PageFooter } from '@/components/shared/PageFooter';
import { ExtractedPersonalInfo } from '@/lib/contentful-api';

interface ContactClientProps {
    personalInfo: ExtractedPersonalInfo | null;
}

export default function ContactClient({ personalInfo }: ContactClientProps) {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [showSuccess, setShowSuccess] = useState(false);

    const contactSections = personalInfo
        ? [
              {
                  title: 'Contact Details',
                  items: [
                      ...(personalInfo.email ? [{ label: 'Email', value: personalInfo.email }] : []),
                      ...(personalInfo.phone ? [{ label: 'Phone', value: personalInfo.phone }] : []),
                      ...(personalInfo.address ? [{ label: 'Address', value: personalInfo.address }] : [])
                  ]
              },
              {
                  title: 'Location',
                  items: [
                      { label: 'City', value: personalInfo.city },
                      { label: 'Residence', value: personalInfo.residence }
                  ]
              }
          ]
        : [];

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 5000);
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <Box component="main" sx={{ flexGrow: 1, overflow: 'hidden' }}>
            <Container sx={{ py: 4 }}>
                <Text.HeadingSection sx={{ mb: 4 }}>Contact information</Text.HeadingSection>

                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
                        gap: 4,
                        mb: 6
                    }}>
                    {contactSections.map((section) => (
                        <ContactCard key={section.title}>
                            <CardContent sx={{ p: '15px' }}>
                                <ContactInfoList>
                                    {section.items.map((item) => (
                                        <li key={item.label}>
                                            <Text.LabelBold>{item.label}</Text.LabelBold>
                                            <Text.BodySmall>{item.value}</Text.BodySmall>
                                        </li>
                                    ))}
                                </ContactInfoList>
                            </CardContent>
                        </ContactCard>
                    ))}
                </Box>

                <Text.HeadingSection sx={{ mb: 4 }}>Get in touch</Text.HeadingSection>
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
                                    '& .MuiInputBase-root': { alignItems: 'flex-start' },
                                    '& .form-icon': { top: 20 }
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

            <PageFooter />
        </Box>
    );
}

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

const ContactInfoList = styled('ul')({
    listStyle: 'none',
    padding: 0,
    margin: 0,
    '& li': {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 5
    }
});

const StyledTextField = styled(TextField)(({ theme }) => ({
    marginBottom: 20,
    '& .MuiInputBase-root': {
        backgroundColor: 'transparent',
        border: `1px solid ${theme.palette.text.disabled}`,
        borderRadius: 0,
        color: theme.palette.text.primary,
        fontSize: '12px',
        '&:hover': { borderColor: theme.palette.primary.main },
        '&.Mui-focused': { borderColor: theme.palette.primary.main }
    },
    '& .MuiInputBase-input': {
        padding: '15px',
        '&::placeholder': { color: theme.palette.text.secondary, opacity: 1 }
    },
    '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
    '& .MuiInputLabel-root': { display: 'none' }
}));

const FormField = styled(Box)({
    position: 'relative',
    marginBottom: 20,
    '& .form-icon': {
        position: 'absolute',
        left: 15,
        top: '50%',
        transform: 'translateY(-50%)',
        fontSize: '14px',
        zIndex: 1
    },
    '& .MuiInputBase-input': { paddingLeft: '45px' }
});

const SubmitButton = styled(Button)(({ theme }) => ({
    height: '45px',
    padding: '0 35px',
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '1.5px',
    fontWeight: 600,
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.background.default,
    border: 'none',
    borderRadius: 0,
    '&:hover': {
        backgroundColor: theme.colors.primaryHover,
        transform: 'translateY(-2px)'
    }
}));

const SuccessMessage = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    color: theme.colors.success,
    fontSize: '12px',
    fontWeight: 600,
    marginTop: 15
}));
