"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Ticket, Search, Filter } from 'lucide-react';
import { getDashboardTickets } from '@/app/actions';

export default function TicketsPage() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchTickets() {
      const data = await getDashboardTickets();
      setTickets(data);
      setIsLoading(false);
    }
    fetchTickets();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">Tickets & Applications</h2>
          <p className="text-[var(--muted-foreground)]">Track the status of your requests.</p>
        </div>
        <Link href="/tickets/create">
          <Button className="gap-2">
            <Plus className="w-4 h-4" /> Create Request
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <div className="flex items-center gap-4">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
              <Input placeholder="Search tickets..." className="pl-9 h-9 bg-[var(--background)]" />
            </div>
            <Button variant="outline" size="sm" className="h-9 gap-2">
              <Filter className="w-4 h-4" /> Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-[var(--border)] overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-[var(--muted)] border-b border-[var(--border)]">
                <tr>
                  <th className="px-4 py-3 font-medium text-[var(--muted-foreground)]">ID</th>
                  <th className="px-4 py-3 font-medium text-[var(--muted-foreground)]">Title</th>
                  <th className="px-4 py-3 font-medium text-[var(--muted-foreground)]">Type</th>
                  <th className="px-4 py-3 font-medium text-[var(--muted-foreground)]">Status</th>
                  <th className="px-4 py-3 font-medium text-[var(--muted-foreground)]">Priority</th>
                  <th className="px-4 py-3 font-medium text-[var(--muted-foreground)]">Created By</th>
                  <th className="px-4 py-3 font-medium text-[var(--muted-foreground)]">Created</th>
                  <th className="px-4 py-3 font-medium text-[var(--muted-foreground)]"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {isLoading ? (
                  <tr><td colSpan={8} className="p-4 text-center">Loading tickets...</td></tr>
                ) : tickets.length === 0 ? (
                  <tr><td colSpan={8} className="p-4 text-center">No tickets found.</td></tr>
                ) : tickets.map(ticket => (
                  <tr key={ticket.id} className="hover:bg-[var(--muted)]/50 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs">{ticket.id.substring(0,8)}</td>
                    <td className="px-4 py-3 font-medium">{ticket.title}</td>
                    <td className="px-4 py-3 text-[var(--muted-foreground)]">{ticket.type.name}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold tracking-wider ${
                        ticket.status === 'APPROVED' ? 'bg-green-500/10 text-green-500' :
                        ticket.status === 'REJECTED' ? 'bg-red-500/10 text-red-500' :
                        ticket.status.includes('PENDING') ? 'bg-[var(--accent)]/10 text-[var(--accent)]' :
                        'bg-[var(--muted-foreground)]/10 text-[var(--muted-foreground)]'
                      }`}>
                        {ticket.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold ${
                        ticket.priority === 'CRITICAL' ? 'text-[var(--destructive)] bg-[var(--destructive)]/10' :
                        ticket.priority === 'HIGH' ? 'text-orange-500 bg-orange-500/10' :
                        'text-[var(--muted-foreground)] bg-[var(--muted)]'
                      }`}>
                        {ticket.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[var(--muted-foreground)]">{ticket.creator.firstName} {ticket.creator.lastName}</td>
                    <td className="px-4 py-3 text-[var(--muted-foreground)]">{new Date(ticket.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-right">
                      <Link href={`/tickets/${ticket.id}`}>
                        <Button variant="ghost" size="sm" className="h-8 px-2 text-[var(--primary)] hover:text-[var(--primary)]/80">View</Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
