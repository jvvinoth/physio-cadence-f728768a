import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Physio Cadence - Expert Physiotherapy Clinic in Chennai',
  description: 'Expert physiotherapy clinic in Chennai specializing in sports injury treatment, rehabilitation, and personalized therapy sessions for optimal recovery and wellness.',
  keywords: ['physiotherapy', 'Chennai', 'sports injury', 'rehabilitation', 'physical therapy', 'wellness'],
  authors: [{ name: 'Physio Cadence' }],
  openGraph: {
    title: 'Physio Cadence - Expert Physiotherapy Clinic in Chennai',
    description: 'Expert physiotherapy clinic in Chennai specializing in sports injury treatment, rehabilitation, and personalized therapy sessions for optimal recovery and wellness.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
