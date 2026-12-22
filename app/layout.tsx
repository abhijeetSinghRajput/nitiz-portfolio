import type { Metadata, Viewport } from 'next';
import '@fontsource/bebas-neue/400.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import '@fontsource/jetbrains-mono/400.css';
import './globals.css';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s · ${SITE.name}` },
  description: SITE.description,
  applicationName: `${SITE.name} Portfolio`,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  keywords: SITE.keywords,
  category: 'design',
  alternates: { canonical: '/' },
  formatDetection: { email: false, telephone: false, address: false },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: `${SITE.name} · Portfolio`,
    title: SITE.title,
    description: SITE.shortDescription,
    locale: SITE.locale,
    firstName: 'Nitiz',
    lastName: 'Sharma',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.shortDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
};

export const viewport: Viewport = { themeColor: '#000000', colorScheme: 'dark', width: 'device-width', initialScale: 1 };

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE.url}/#person`,
      name: SITE.name,
      jobTitle: SITE.role,
      url: SITE.url,
      image: `${SITE.url}/opengraph-image`,
      description: SITE.description,
      address: { '@type': 'PostalAddress', addressLocality: 'Meerut', addressRegion: 'Uttar Pradesh', addressCountry: 'IN' },
      worksFor: { '@type': 'CollegeOrUniversity', name: 'SRM Institute of Science and Technology (Delhi-NCR Campus)' },
      alumniOf: [
        { '@type': 'EducationalOrganization', name: 'Arena Animation' },
        { '@type': 'HighSchool', name: 'Swami Vivekanand Inter College, Partapur, Meerut' },
        { '@type': 'HighSchool', name: 'Sophia High School, Partapur, Meerut' },
      ],
      hasCredential: { '@type': 'EducationalOccupationalCredential', name: 'Graphic & Video Editing Certificate Course', recognizedBy: { '@type': 'Organization', name: 'Arena Animation' } },
      knowsAbout: ['Graphic Design', 'Logo Design', 'Social Media Post Design', 'Thumbnail Design', 'Printing Design', 'Adobe Illustrator', 'Adobe Photoshop', 'CorelDraw', 'Canva'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: `${SITE.name} · Portfolio`,
      inLanguage: 'en-IN',
      about: { '@id': `${SITE.url}/#person` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <h1 className="sr-only">
          {SITE.name} · {SITE.role}
        </h1>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
