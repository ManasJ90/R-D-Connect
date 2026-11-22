import type { Metadata } from 'next';
import './globals.css';
import { TopBar } from '@/components/layout/TopBar';
import { Header } from '@/components/layout/Header';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingSocials } from '@/components/layout/FloatingSocials';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';

export const metadata: Metadata = {
  title: 'R&D Connect | KSSEM Research & Development Portal',
  description: 'R&D Connect — Official Research & Development Portal of K. S. School of Engineering and Management (KSSEM), Bengaluru. VTU Affiliated, AICTE Approved, NAAC & NBA Accredited.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#F8FAFC]">
        <TopBar />
        <Header />
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingSocials />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
