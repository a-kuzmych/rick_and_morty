import { Inter } from 'next/font/google';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import LayoutShell from '@/components/layout/LayoutShell';
import { FavoritesProvider } from '@/context/FavoritesContext';
import '@/app/globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '700'],
});

export const metadata = {
  title: 'Rick and Morty app',
  description: 'Explore the Rick and Morty universe',
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} flex min-h-screen flex-col bg-[#1E1E20]`}
      >
        <FavoritesProvider>
          <LayoutShell header={<Header />} footer={<Footer />}>
            {children}
          </LayoutShell>
        </FavoritesProvider>
      </body>
    </html>
  );
}
