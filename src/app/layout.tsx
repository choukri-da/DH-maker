import { Suspense } from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { createClient } from '@/lib/supabase/server';
import { Navbar } from '@/components/Navbar';
import { CartDrawer } from '@/components/CartDrawer';
import { StoreHydration } from '@/components/StoreHydration';

export const metadata: Metadata = {
  title: 'D.H-maker | Accessoires et équipements',
  description: 'Découvrez des accessoires et équipements pratiques pour la maison, la voiture, le jardin et le quotidien.',
};

async function AuthenticatedNavbar() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return <Navbar userEmail={user?.email} />;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-[#f7f7f5] text-zinc-900 antialiased">
        <StoreHydration />
        <Suspense fallback={<Navbar userEmail={null} />}>
          <AuthenticatedNavbar />
        </Suspense>
        <CartDrawer />
        {children}
      </body>
    </html>
  );
}
