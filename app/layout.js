import './globals.css';
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';

const display = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  title: 'OBSIDIAN — Engineered For Precision',
  description:
    'A cinematic experience for the OBSIDIAN mechanical keyboard. CNC aluminum, hot-swap PCB, gasket mount. Engineered for precision, built for feel.',
  metadataBase: new URL('https://obsidian.keyboards'),
  openGraph: {
    title: 'OBSIDIAN — Engineered For Precision',
    description: 'Every keystroke matters. A futuristic premium mechanical keyboard experience.',
    type: 'website',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#05060a',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
