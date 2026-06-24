import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Edict Events | Premium Virtual Platform Provider',
  description: 'Empowering professionals globally to share expertise, connect with top service providers, and build unforgettable virtual experiences.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-obsidian antialiased text-white">{children}</body>
    </html>
  );
}