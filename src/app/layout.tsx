import { Suspense } from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { createClient } from '@/lib/supabase/server';
import { Navbar } from '@/components/Navbar';
import { CartDrawer } from '@/components/CartDrawer';

export const metadata: Metadata = {
  title: 'D.H-maker — Accessoires & équipements',
  description: 'Découvrez des accessoires et équipements pour la maison, la voiture et vos loisirs sur D.H-maker.',
};

async function AuthenticatedNavbar() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return <Navbar userEmail={user?.email} />;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body suppressHydrationWarning className="min-h-screen bg-[#f7f7f5] text-[#171717] antialiased">
        <Suspense fallback={<Navbar userEmail={null} />}>
          <AuthenticatedNavbar />
        </Suspense>
        <CartDrawer />
        {children}
      </body>
    </html>
  );
}
