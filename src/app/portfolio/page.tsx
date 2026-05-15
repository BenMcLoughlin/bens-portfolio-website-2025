import React from 'react';
import { getProjects, extractProject } from '../../lib/contentful-api';
import PortfolioClient from './PortfolioClient';

export default async function Portfolio() {
    const projectEntries = await getProjects();
    const projects = projectEntries.map(extractProject);

    // Build unique category list from the project data
    const categories = Array.from(new Set(projects.map((p) => p.category))).filter(Boolean);
    const projectCategories = [
        { key: 'all', label: 'All' },
        ...categories.map((cat) => ({ key: cat, label: cat.charAt(0).toUpperCase() + cat.slice(1) }))
    ];

    return <PortfolioClient projects={projects} projectCategories={projectCategories} />;
}
