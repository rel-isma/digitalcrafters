import type {Metadata} from 'next';
import { Inter, Syne } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
});

export const metadata: Metadata = {
  title: 'Digital Crafters | Premium Digital Agency',
  description: 'We craft top-tier digital solutions, custom e-commerce websites, and high-converting landing pages.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${syne.variable} font-sans bg-zinc-950 text-zinc-50 antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
