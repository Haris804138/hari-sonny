import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sony Admin Dashboard Flow',
  description: 'A minimal Next.js app shell.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
