import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AttendEase – Smart Student Attendance Management System',
  description:
    'Smart Student Attendance Management System for tracking subject-wise classes, calculating attendance percentages and 75% recovery targets, generating CSV reports, and viewing monthly calendars.',
  openGraph: {
    title: 'AttendEase – Smart Student Attendance Management System',
    description:
      'University LMS-inspired student attendance dashboard for REVA University B.Tech CSE (AI & ML).',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AttendEase – Smart Student Attendance Management System',
    description:
      'University LMS-inspired student attendance dashboard with subject CRUD, 75% calculator, CSV reports, and calendar.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700&family=Public+Sans:wght@400;500;600&display=swap"
        />
      </head>
      <body
        className="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 antialiased selection:bg-indigo-600 selection:text-white"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
