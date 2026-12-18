import { type Metadata } from 'next'
import Script from 'next/script'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'
import {
  defaultOpenGraph,
  rssAlternates,
  siteMetadataBase,
  siteName,
} from '@/lib/metadata'

import '@/styles/tailwind.css'

export const metadata: Metadata = {
  metadataBase: siteMetadataBase,
  title: {
    template: `%s - ${siteName}`,
    default: `${siteName} - Software and AI Engineer`,
  },
  description:
    'I’m Doruk, Software engineer and AI team lead who takes product ideas from zero to funded teams',
  openGraph: defaultOpenGraph,
  twitter: {
    card: 'summary',
  },
  alternates: {
    types: rssAlternates,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex h-full bg-zinc-50 dark:bg-black">
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
        <Script
          src="/u/s.js"
          data-website-id="8f239d7b-33c9-4c58-a105-f134db635fb2"
          data-domains="doruktaneli.com,www.doruktaneli.com"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
