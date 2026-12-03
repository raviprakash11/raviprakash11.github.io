import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
// Same CSS order as the original index.html
import '@/styles/vendor/simple-line-icons/css/simple-line-icons.css';
import '@/styles/vendor/bootstrap/css/bootstrap.min.css';
import '@/styles/vendor/animate.css';
import 'swiper/css';
import '@/styles/layout.scss';
import BackgroundArt from '@/components/layout/BackgroundArt';

export const metadata: Metadata = {
  title: 'Ravi Prakash',
  icons: { icon: '/img/icon/brandmainlogo.png' },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css?family=Hind:300,400,500,600,700" rel="stylesheet" type="text/css" />
      </head>
      <body id="body">
        <BackgroundArt />
        {children}
      </body>
    </html>
  );
}
