import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap'
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'MEGASOLUSINDO | Konstruksi Bangunan, Telekomunikasi, dan Infrastruktur',
    template: '%s | MEGASOLUSINDO'
  },
  description:
    'Website corporate premium PT. Mitra Sukses Gemilang Solusi Indonesia (MEGASOLUSINDO) untuk layanan konstruksi bangunan, fiber optic, infrastruktur telekomunikasi, dan pengadaan perangkat IT.',
  keywords: [
    'Konstruksi Bangunan',
    'Jasa Konstruksi Fiber Optic',
    'Infrastruktur Telekomunikasi',
    'Instalasi Jaringan Fiber Optic',
    'Pembangunan Jaringan FTTH',
    'Supplier Perangkat IT',
    'Jasa Instalasi Jaringan LAN dan CCTV',
    'MEGASOLUSINDO Bandar Lampung'
  ],
  authors: [{ name: 'PT. Mitra Sukses Gemilang Solusi Indonesia' }],
  openGraph: {
    title: 'MEGASOLUSINDO | Konstruksi Bangunan, Telekomunikasi, dan Infrastruktur',
    description:
      'Solusi konstruksi bangunan, infrastruktur telekomunikasi, dan pengadaan perangkat IT terintegrasi untuk kebutuhan proyek dan kemitraan bisnis.',
    type: 'website',
    locale: 'id_ID',
    siteName: 'MEGASOLUSINDO',
    images: ['/opengraph-image']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MEGASOLUSINDO | Konstruksi Bangunan, Telekomunikasi, dan Infrastruktur',
    description:
      'Solusi konstruksi bangunan, infrastruktur telekomunikasi, dan pengadaan perangkat IT terintegrasi untuk kebutuhan proyek dan kemitraan bisnis.',
    images: ['/opengraph-image']
  },
  icons: {
    icon: '/icon',
    apple: '/icon'
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable} overflow-x-hidden bg-paper font-sans text-charcoal antialiased`}>
        {children}
      </body>
    </html>
  );
}
