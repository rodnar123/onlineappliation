import { Inter } from 'next/font/google';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import Header from '@/components/layout/Header';
import './globals.css';
import { Providers } from '@/Providers';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <ErrorBoundary>
            <Header />
            {children}
          </ErrorBoundary>
        </Providers>
      </body>
    </html>
  );
}
