"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Building, Calendar, CheckCircle } from 'lucide-react';

export default function DepartmentWorkspacePage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight mb-2">Department Workspace</h2>
        <p className="text-[var(--muted-foreground)]">Aggregate view of your team's capacity and leave statuses.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[var(--muted-foreground)]">Total Employees</CardTitle>
            <Users className="w-4 h-4 text-[var(--primary)]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">24</div>
            <p className="text-xs text-[var(--muted-foreground)] mt-1">Engineering Dept</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[var(--muted-foreground)]">On Leave Today</CardTitle>
            <Building className="w-4 h-4 text-[var(--destructive)]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[var(--destructive)]">3</div>
            <p className="text-xs text-[var(--muted-foreground)] mt-1">12.5% reduction in capacity</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[var(--muted-foreground)]">Pending Leave Approvals</CardTitle>
            <Calendar className="w-4 h-4 text-[var(--accent)]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">5</div>
            <p className="text-xs text-[var(--muted-foreground)] mt-1">Awaiting Manager review</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[var(--muted-foreground)]">Approved This Month</CardTitle>
            <CheckCircle className="w-4 h-4 text-[var(--secondary)]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">12</div>
            <p className="text-xs text-[var(--muted-foreground)] mt-1">Total days granted</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Team Leave Schedule</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-[var(--border)] rounded-lg bg-[var(--muted)]/50">
               <div>
                 <p className="font-medium text-sm">Alice Smith <span className="ml-2 text-xs text-[var(--muted-foreground)]">Software Engineer</span></p>
                 <p className="text-xs text-[var(--primary)] font-medium mt-1">Sick Leave</p>
               </div>
               <div className="text-right">
                 <p className="text-sm font-semibold text-[var(--destructive)]">Away</p>
                 <p className="text-xs text-[var(--muted-foreground)]">Returns Tomorrow</p>
               </div>
            </div>
            <div className="flex items-center justify-between p-4 border border-[var(--border)] rounded-lg">
               <div>
                 <p className="font-medium text-sm">Bob Jones <span className="ml-2 text-xs text-[var(--muted-foreground)]">DevOps Engineer</span></p>
                 <p className="text-xs text-[var(--accent)] font-medium mt-1">Personal Leave</p>
               </div>
               <div className="text-right">
                 <p className="text-sm font-semibold text-[var(--muted-foreground)]">Upcoming</p>
                 <p className="text-xs text-[var(--muted-foreground)]">Oct 12 - Oct 15</p>
               </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
