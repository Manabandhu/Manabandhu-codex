import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Rajesh Koyi | Senior Software Engineer Portfolio',
  description:
    'Portfolio for Rajesh Koyi, Senior Software Engineer and Full Stack Developer focused on React, Next.js, Java Spring Boot, AWS, enterprise cloud systems, and AI-augmented engineering.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans text-slate-900 antialiased dark:text-slate-100">{children}</body>
    </html>
  );
}
