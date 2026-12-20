import { Suspense } from 'react';
import { AuthenticatedNavbar } from '@/components/AuthenticatedNavbar';
import { Navbar } from '@/components/Navbar';
import { CartDrawer } from '@/components/CartDrawer';
import { StoreFooter } from '@/components/StoreFooter';
import { ScrollEffects } from '@/components/ScrollEffects';

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={<Navbar userEmail={null} isAdmin={false} />}>
        <AuthenticatedNavbar />
      </Suspense>
      <CartDrawer />
      {children}
      <StoreFooter />
      <ScrollEffects />
    </>
  );
}
