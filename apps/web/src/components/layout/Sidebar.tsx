"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  TicketPlus, 
  Ticket, 
  CheckCircle, 
  Building2, 
  GitMerge, 
  BarChart3, 
  ShieldAlert, 
  Settings 
} from 'lucide-react';

import { Users } from 'lucide-react';

const EMPLOYEE_NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Create Request', href: '/tickets/create', icon: TicketPlus },
  { label: 'My Applications', href: '/tickets', icon: Ticket },
  { label: 'Approvals', href: '/approvals', icon: CheckCircle },
  { label: 'Company Tree', href: '/company-tree', icon: Users },
];

const ADMIN_NAV_ITEMS = [
  { label: 'Analytics', href: '/analytics', icon: BarChart3 },
  { label: 'Audit Logs', href: '/admin/audit', icon: ShieldAlert },
  { label: 'Admin Settings', href: '/admin/users', icon: Settings },
];

export function Sidebar({ session }: { session?: any }) {
  const pathname = usePathname();
  
  const userRole = session?.roles?.includes('ADMIN') ? 'ADMIN' : 'EMPLOYEE';
  
  const navItems = userRole === 'ADMIN' 
    ? [...EMPLOYEE_NAV_ITEMS, ...ADMIN_NAV_ITEMS] 
    : EMPLOYEE_NAV_ITEMS;

  return (
    <div className="w-64 border-r border-[var(--border)] bg-[var(--card)] flex flex-col h-screen shrink-0 hidden md:flex">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-[var(--primary)] text-[var(--primary-foreground)] flex items-center justify-center font-bold">
          E
        </div>
        <span className="font-semibold text-lg text-[var(--foreground)] tracking-tight">Enterprise</span>
      </div>
      
      <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-[var(--muted-foreground)] rounded-md hover:bg-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-[var(--border)]">
        <div className="px-3 py-2 text-xs font-medium text-[var(--muted-foreground)]">
          System Status: <span className="text-[var(--accent)]">ONLINE</span>
        </div>
      </div>
    </div>
  );
}
