import { Suspense } from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { createClient } from '@/lib/supabase/server';
import { Navbar } from '@/components/Navbar';
import { CartDrawer } from '@/components/CartDrawer';

export const metadata: Metadata = {
  title: 'D.H-maker — Discover more.',
  description: 'A considered marketplace for spaces, hospitality, mobility and everyday essentials.',
};

async function AuthenticatedNavbar() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return <Navbar userEmail={user?.email} />;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f7f7f5] text-[#171717] antialiased">
        <Suspense fallback={<Navbar userEmail={null} />}>
          <AuthenticatedNavbar />
        </Suspense>
        <CartDrawer />
        {children}
      </body>
    </html>
  );
}
