import type { Metadata } from 'next';
import './globals.css';
import SearchBar from '@/components/SearchBar';
export const revalidate = 0;
export const metadata: Metadata = {
    title: 'Star Weather',
    description: 'Local conditions, temperature forecasts, air quality and wind maps.',
    metadataBase: new URL('https://star-weather-swart.vercel.app'),
    openGraph: { images: [{ url: '/banner.png' }] },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body>
                <div className="shell mx-auto">
                    <SearchBar />
                    {children}
                </div>
            </body>
        </html>
    );
}
