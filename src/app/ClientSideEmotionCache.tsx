'use client';

import React from 'react';
import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';

const cache = createCache({
    key: 'css',
    prepend: true
});

export default function ClientSideEmotionCache({ children }: { children: React.ReactNode }) {
    return <CacheProvider value={cache}>{children}</CacheProvider>;
}
