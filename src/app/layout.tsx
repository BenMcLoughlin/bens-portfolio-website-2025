import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import Layout from '@/components/layout/Layout';

const poppins = Poppins({
    weight: ['300', '400', '600', '800'],
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-poppins'
});

export const metadata: Metadata = {
    title: 'Portfolio Website',
    description: 'A portfolio website built with Next.js and Material-UI',
    icons: {
        icon: '/favicon.ico'
    }
};

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${poppins.variable} antialiased`}>
                <Providers>
                    <Layout>{children}</Layout>
                </Providers>
            </body>
        </html>
    );
}
