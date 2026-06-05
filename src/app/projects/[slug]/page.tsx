import React from 'react';
import { getProjectBySlug, extractProject } from '../../../lib/contentful-api';
import { notFound } from 'next/navigation';
import ProjectDetail from './ProjectDetail';

interface Props {
    params: Promise<{ slug: string }>;
}

export default async function ProjectDetailPage({ params }: Props) {
    const { slug } = await params;
    const entry = await getProjectBySlug(slug);
    if (!entry) notFound();
    const project = extractProject(entry);
    return <ProjectDetail project={project} />;
}
