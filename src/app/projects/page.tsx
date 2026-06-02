import React from 'react';
import { getProjects, extractProject } from '../../lib/contentful-api';
import ProjectsClient from './ProjectsClient';

export default async function Projects() {
    const projectEntries = await getProjects();
    const projects = projectEntries.map(extractProject);

    // Build unique category list from the project data
    const categories = Array.from(new Set(projects.map((p) => p.category))).filter(Boolean);
    const projectCategories = [
        { key: 'all', label: 'All' },
        ...categories.map((cat) => ({ key: cat, label: cat.charAt(0).toUpperCase() + cat.slice(1) }))
    ];

    return <ProjectsClient projects={projects} projectCategories={projectCategories} />;
}
