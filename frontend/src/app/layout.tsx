import type { Metadata } from 'next';
import { Inter, Merriweather } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const serif = Merriweather({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-serif' });

export const metadata: Metadata = {
  title: "NESA EDU AI Agent | India's Self-Learning AI Teaching Partner",
  description: '30 AI engines for teachers and students, aligned to NEP 2020.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${serif.variable}`}>{children}</body>
    </html>
  );
}
