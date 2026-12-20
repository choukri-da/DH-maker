import { Suspense } from 'react';
import { AuthenticatedNavbar } from '@/components/AuthenticatedNavbar';
import { AdminNavbar } from '@/components/admin/AdminNavbar';
import { AdminCartDrawer } from '@/components/admin/AdminCartDrawer';

// The admin area keeps the original navigation and cart exactly as they were.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={<AdminNavbar userEmail={null} isAdmin={false} />}>
        <AuthenticatedNavbar variant="admin" />
      </Suspense>
      <AdminCartDrawer />
      {children}
    </>
  );
}
