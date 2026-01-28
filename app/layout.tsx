import './globals.css'
import type { Metadata } from 'next'
import { siteConfig } from './config/siteConfig'

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: siteConfig.siteName,
  description: siteConfig.siteDescription,
  keywords: siteConfig.keywords.join(', '),
  authors: [{ name: siteConfig.consultant.name }],
  creator: siteConfig.consultant.name,
  publisher: siteConfig.consultant.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    url: siteConfig.siteUrl,
    siteName: siteConfig.siteName,
    title: siteConfig.siteName,
    description: siteConfig.siteDescription,
    images: [
      {
        url: siteConfig.ogImageUrl,
        width: 1200,
        height: 630,
        alt: siteConfig.siteName,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.siteName,
    description: siteConfig.siteDescription,
    images: [siteConfig.ogImageUrl],
  },
  alternates: {
    canonical: siteConfig.siteUrl,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#1e3a8a" />
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&display=swap"
          rel="stylesheet"
        />
        {/* 構造化データ：LocalBusiness（ローカルSEO強化） */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              name: siteConfig.consultant.name,
              image: siteConfig.ogImageUrl,
              '@id': siteConfig.siteUrl,
              url: siteConfig.siteUrl,
              telephone: siteConfig.consultant.phone,
              email: siteConfig.consultant.email,
              address: {
                '@type': 'PostalAddress',
                addressLocality: '千葉県',
                addressRegion: '千葉県',
                addressCountry: 'JP',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 35.6074,
                longitude: 140.1065,
              },
              areaServed: [
                {
                  '@type': 'City',
                  name: '千葉市',
                },
                {
                  '@type': 'City',
                  name: '船橋市',
                },
                {
                  '@type': 'City',
                  name: '柏市',
                },
              ],
              priceRange: '¥¥',
              description: siteConfig.siteDescription,
              serviceType: '中小企業診断士・経営コンサルティング',
            }),
          }}
        />
        {/* 構造化データ：Person */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: siteConfig.consultant.name,
              jobTitle: '中小企業診断士',
              affiliation: {
                '@type': 'Organization',
                name: siteConfig.consultant.organization,
              },
              url: siteConfig.siteUrl,
              email: siteConfig.consultant.email,
              telephone: siteConfig.consultant.phone,
              address: {
                '@type': 'PostalAddress',
                addressRegion: '千葉県',
                addressCountry: 'JP',
              },
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
