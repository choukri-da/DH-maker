import { connection } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { Navbar } from '@/components/Navbar';
import { AdminNavbar } from '@/components/admin/AdminNavbar';

export async function AuthenticatedNavbar({ variant = 'store' }: { variant?: 'store' | 'admin' }) {
  // Authentication depends on the incoming request and must not run during prerendering.
  await connection();

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  let isAdmin = false;
  if (user) {
    const { data } = await supabase.from('admin_users').select('user_id').eq('user_id', user.id).maybeSingle();
    isAdmin = Boolean(data);
  }
  if (variant === 'admin') return <AdminNavbar userEmail={user?.email} isAdmin={isAdmin} />;
  return <Navbar userEmail={user?.email} isAdmin={isAdmin} />;
}
