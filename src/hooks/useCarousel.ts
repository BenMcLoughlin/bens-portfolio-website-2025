import { useState } from 'react';
import { ExtractedProject } from '@/lib/contentful-api';

export function useCarousel(project: ExtractedProject) {
    const images: string[] =
        project.screenshots.length > 0
            ? project.screenshots
            : project.primaryScreenshot
              ? [project.primaryScreenshot]
              : project.thumbnail
                ? [project.thumbnail]
                : [];

    const [activeIndex, setActiveIndex] = useState(0);

    const prev = () => setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
    const next = () => setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1));

    return { images, activeIndex, setActiveIndex, prev, next };
}
