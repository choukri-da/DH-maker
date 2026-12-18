import { requireAdmin } from '@/lib/admin';
import { AdminDashboard } from '@/components/admin/AdminDashboard';

export default async function AdminPage() {
  const { user } = await requireAdmin();
  return <AdminDashboard email={user.email ?? ''} />;
}
