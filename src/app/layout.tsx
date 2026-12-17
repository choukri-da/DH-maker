import { Suspense } from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { createClient } from '@/lib/supabase/server';
import { Navbar } from '@/components/Navbar';
import { CartDrawer } from '@/components/CartDrawer';

export const metadata: Metadata = {
  title: 'D.H-maker — Nouveaux produits et annonces',
  description: 'Découvrez les nouveaux produits et annonces sur D.H-maker.',
};

async function AuthenticatedNavbar() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return <Navbar userEmail={user?.email} />;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f5f8ff] text-[#10264d] antialiased">
        <Suspense fallback={<Navbar userEmail={null} />}>
          <AuthenticatedNavbar />
        </Suspense>
        <CartDrawer />
        {children}
      </body>
    </html>
  );
}
