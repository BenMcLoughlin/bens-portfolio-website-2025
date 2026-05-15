import React from 'react';
import { getWorkExperience, extractWorkExperience, getEducation, extractEducation } from '../../lib/contentful-api';
import HistoryClient from './HistoryClient';

export default async function History() {
    const [workEntries, educationEntries] = await Promise.all([getWorkExperience(), getEducation()]);

    const workHistory = workEntries.map(extractWorkExperience);
    const education = educationEntries.map(extractEducation);

    return <HistoryClient workHistory={workHistory} education={education} />;
}
