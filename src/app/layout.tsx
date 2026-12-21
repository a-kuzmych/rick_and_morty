import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import "@/app/globals.css";

export const metadata = {
  title: 'Rick and Morty app',
  description: 'Explore the Rick and Morty universe',
  icons: {
    icon: '/favicon.svg'
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
<main className="flex-1">{children}</main>
<Footer />
      </body>
    </html>
  );
}
