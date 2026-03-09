
import type {Metadata} from 'next';
import './globals.css';
import { OSProvider } from '@/hooks/use-os';

export const metadata: Metadata = {
  title: 'Developer OS | Portfolio',
  description: 'A futuristic desktop-style portfolio environment.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-primary/30">
        <OSProvider>
          {children}
        </OSProvider>
      </body>
    </html>
  );
}
