import type { Metadata } from 'next';
import { Space_Grotesk, Instrument_Sans, Space_Mono } from 'next/font/google';
import { ScholarProvider } from '@/components/ScholarProvider';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument-sans',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
});

export const metadata: Metadata = {
  title: 'Scholar Notes — Collaborative Study Workspace',
  description:
    'Collaborative university study workspace for subject notes, PDFs, rich-text LaTeX editing, notice board bulletins, calendar planning, and class attendance tracking.',
  openGraph: {
    title: 'Scholar Notes — Collaborative Study Workspace',
    description:
      'Collaborative university study workspace for subject notes, PDFs, rich-text LaTeX editing, notice board bulletins, calendar planning, and class attendance tracking.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Scholar Notes — Collaborative Study Workspace',
    description:
      'Collaborative university study workspace for subject notes, PDFs, rich-text LaTeX editing, notice board bulletins, calendar planning, and class attendance tracking.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSans.variable} ${spaceMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-pale-sky selection:text-light-on-surface"
      >
        <ScholarProvider>{children}</ScholarProvider>
      </body>
    </html>
  );
}
