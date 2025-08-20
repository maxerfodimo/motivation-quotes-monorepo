import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Motivation Quotes',
  description: 'Discover inspiring quotes to fuel your day',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
