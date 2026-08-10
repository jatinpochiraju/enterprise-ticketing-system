import { AppShell } from '@/components/layout/AppShell';
import { getSession } from '@/app/actions';

export default async function MainLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  return <AppShell session={session}>{children}</AppShell>;
}
