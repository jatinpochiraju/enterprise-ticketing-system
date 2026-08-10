"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Clock } from 'lucide-react';
import { getDashboardTickets, approveTicket, getSession } from '@/app/actions';

export default function ApprovalsPage() {
  const [approvals, setApprovals] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const sess = await getSession();
      setSession(sess);
      const tickets = await getDashboardTickets();
      // Filter for tickets that need approval and are NOT created by the current user
      const pending = tickets.filter(t => 
        t.status.includes('PENDING') && t.creatorId !== sess?.userId
      );
      setApprovals(pending);
      setIsLoading(false);
    }
    load();
  }, []);

  const handleQuickApprove = async (id: string) => {
    const res = await approveTicket(id);
    if (res.success) {
      setApprovals(prev => prev.filter(t => t.id !== id));
      alert('Approved successfully');
    } else {
      alert('Error approving: ' + res.error);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight mb-2">My Approvals</h2>
        <p className="text-[var(--muted-foreground)]">Requests requiring your explicit authorization.</p>
      </div>

      <div className="grid gap-6">
        {isLoading ? (
          <div className="text-center p-12">Loading...</div>
        ) : approvals.map(approval => (
          <Card key={approval.id} className="border-l-4 border-l-[var(--accent)] hover:border-l-[var(--primary)] transition-colors">
            <CardContent className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[var(--muted-foreground)] bg-[var(--muted)] px-2 py-0.5 rounded">{approval.id.substring(0,8)}</span>
                  <h3 className="font-semibold text-lg">{approval.title}</h3>
                </div>
                <div className="flex items-center gap-4 text-sm text-[var(--muted-foreground)]">
                  <span>From: <span className="font-medium text-[var(--foreground)]">{approval.creator.firstName} {approval.creator.lastName}</span></span>
                  <span>Type: {approval.type.name}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3 shrink-0">
                <Link href={`/tickets/${approval.id}`}>
                  <Button variant="outline">Review Request</Button>
                </Link>
                <Button onClick={() => handleQuickApprove(approval.id)} className="bg-green-600 hover:bg-green-700 text-white gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Quick Approve
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {!isLoading && approvals.length === 0 && (
          <div className="text-center p-12 border-2 border-dashed border-[var(--border)] rounded-lg">
            <CheckCircle2 className="w-12 h-12 text-[var(--muted-foreground)] mx-auto mb-4" />
            <h3 className="text-lg font-medium">All caught up</h3>
            <p className="text-[var(--muted-foreground)]">There are no pending approvals assigned to you.</p>
          </div>
        )}
      </div>
    </div>
  );
}
