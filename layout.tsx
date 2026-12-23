import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SH1NRA PUBG TDM',
  description: 'SH1NRA PUBG TDM Tournament',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="mn">
      <body>{children}</body>
    </html>
  );
}
