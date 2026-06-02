import React from 'react';
import { getPersonalInfo, extractPersonalInfo } from '@/lib/contentful-api';
import ContactPage from './Contact';

export default async function Contact() {
    const entry = await getPersonalInfo();
    const personalInfo = entry ? extractPersonalInfo(entry) : null;

    return <ContactPage personalInfo={personalInfo} />;
}
