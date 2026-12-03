import { assetPath } from './asset-path';
import './globals.css';
import './chapters.css';
import './motion.css';

export const metadata = {
  title: 'Classic Mouldings | Architectural Finishes in Kenya',
  description: 'Explore architectural mouldings, decorative paints and natural stone from Classic Mouldings. Visit our showrooms on Mombasa Road and in Nanyuki.',
  robots: { index: false, follow: false },
  icons: { icon: assetPath('logo.webp') },
};

export const viewport = {
  themeColor: '#f8f5ee',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body id="top">{children}</body>
    </html>
  );
}
