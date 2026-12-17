// src/app/layout.tsx
import { Suspense } from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { createClient } from '@/lib/supabase/server';
import { Navbar } from '@/components/Navbar';
import { CartDrawer } from '@/components/CartDrawer';
import { StoreHydration } from '@/components/StoreHydration';

export const metadata: Metadata = {
  title: 'D.H-maker | Multi-Category Marketplace',
  description:
    'Discover useful home, hospitality, automotive, garden, heating, cooling, and cleaning equipment and accessories.',
};

async function AuthenticatedNavbar() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return <Navbar userEmail={user?.email} />;
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-zinc-50 text-zinc-900 antialiased">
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
