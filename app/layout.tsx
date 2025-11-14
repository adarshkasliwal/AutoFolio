import './globals.css'
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from './providers';

console.log("🟥 RootLayout FILE LOADED");

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Autofolio - AI-Powered Resume to Portfolio',
  description: 'Transform your resume into a stunning portfolio website with AI',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  console.log("🟥 RootLayout COMPONENT MOUNTED");

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
