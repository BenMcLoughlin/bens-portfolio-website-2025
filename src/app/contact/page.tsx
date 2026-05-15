import React from 'react';
import { getPersonalInfo, extractPersonalInfo } from '@/lib/contentful-api';
import ContactClient from './ContactClient';

export default async function Contact() {
    const entry = await getPersonalInfo();
    const personalInfo = entry ? extractPersonalInfo(entry) : null;

    return <ContactClient personalInfo={personalInfo} />;
}
