'use client';

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/Navigation';
import { useState, useEffect } from 'react';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isDark, setIsDark] = useState(true);

  // Expose theme toggle to window for Navigation component to use
  useEffect(() => {
    (window as any).toggleTheme = () => setIsDark(prev => !prev);
  }, []);

  return (
    <html lang="en" className={isDark ? 'dark' : ''}>
      <body className={`${inter.className} bg-white dark:bg-black text-black dark:text-white antialiased transition-colors duration-200`}>
        <div className="flex h-[100dvh] overflow-hidden">
          <Navigation />
          <main className="flex-1 overflow-y-auto pb-12 md:pb-0 relative">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
