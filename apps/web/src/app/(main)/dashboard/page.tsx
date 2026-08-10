"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Ticket, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TicketList } from '@/components/TicketList';
import { AnonymousComplaintForm } from '@/components/AnonymousComplaintForm';

const data = [
  { name: 'Mon', tickets: 40 },
  { name: 'Tue', tickets: 30 },
  { name: 'Wed', tickets: 55 },
  { name: 'Thu', tickets: 45 },
  { name: 'Fri', tickets: 60 },
  { name: 'Sat', tickets: 20 },
  { name: 'Sun', tickets: 15 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight mb-2">Leave Dashboard</h2>
        <p className="text-[var(--muted-foreground)]">Overview of leave applications and organizational capacity.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[var(--muted-foreground)]">Pending HR Review</CardTitle>
            <Ticket className="w-4 h-4 text-[var(--primary)]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">12</div>
            <p className="text-xs text-[var(--muted-foreground)] mt-1">+4 from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[var(--muted-foreground)]">Manager Approvals</CardTitle>
            <Clock className="w-4 h-4 text-[var(--secondary)]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">34</div>
            <p className="text-xs text-[var(--muted-foreground)] mt-1">Awaiting direct manager sign-off</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[var(--muted-foreground)]">Approved Leaves</CardTitle>
            <CheckCircle2 className="w-4 h-4 text-[var(--accent)]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">89</div>
            <p className="text-xs text-[var(--muted-foreground)] mt-1">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[var(--muted-foreground)]">Rejected</CardTitle>
            <AlertCircle className="w-4 h-4 text-[var(--destructive)]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">3</div>
            <p className="text-xs text-[var(--destructive)] mt-1">Insufficient coverage</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        <TicketList />

        <div className="md:col-span-3 space-y-6">
          <AnonymousComplaintForm />
          
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[
                  { time: '10 mins ago', desc: 'Sick Leave #4892 approved by Manager.' },
                  { time: '1 hour ago', desc: 'HR noted Personal Leave request for Alice Smith.' },
                  { time: '3 hours ago', desc: 'Vacation request #4880 escalated to Higher Auth.' },
                  { time: '5 hours ago', desc: 'Personal Leave request rejected (no coverage).' }
                ].map((activity, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-2 h-2 mt-2 rounded-full bg-[var(--primary)] shrink-0" />
                    <div>
                      <p className="text-sm font-medium">{activity.desc}</p>
                      <p className="text-xs text-[var(--muted-foreground)] mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
