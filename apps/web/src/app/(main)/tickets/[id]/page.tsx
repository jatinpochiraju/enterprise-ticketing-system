"use client";

import { useEffect, useState, use } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShieldAlert, Clock, User, Building, FileText, MessageSquare, Check, X, AlertTriangle } from 'lucide-react';
import { getTicket, getSession, approveTicket } from '@/app/actions';

export default function TicketDetailsPage({ params }: { params: Promise<{ id: string }> | { id: string } }) {
  const resolvedParams = typeof (params as any)?.then === 'function' ? use(params as Promise<{ id: string }>) : (params as { id: string });
  const ticketId = resolvedParams?.id;

  const [ticket, setTicket] = useState<any>(null);
  const [session, setSession] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!ticketId) return;
      const sess = await getSession();
      setSession(sess);
      
      const t = await getTicket(ticketId);
      setTicket(t);
      setIsLoading(false);
    }
    load();
  }, [ticketId]);

  const handleApprove = async () => {
    if (!ticketId) return;
    const res = await approveTicket(ticketId);
    if (res.success) {
      alert('Approved successfully');
      // Reload ticket
      const t = await getTicket(ticketId);
      setTicket(t);
    } else {
      alert('Error approving: ' + res.error);
    }
  };

  if (isLoading) return <div className="p-8">Loading ticket details...</div>;
  if (!ticket) return <div className="p-8">Ticket not found.</div>;

  const isCreator = session?.userId === ticket.creatorId;
  const isManagerOrAdmin = session?.roles.includes('MANAGER') || session?.roles.includes('ADMIN');
  const canApprove = !isCreator && isManagerOrAdmin && ticket.status !== 'APPROVED';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h2 className="text-3xl font-bold tracking-tight">{ticket.title}</h2>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${ticket.status === 'APPROVED' ? 'bg-green-500/10 text-green-500' : 'bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/20'}`}>
              {ticket.status}
            </span>
          </div>
          <p className="text-[var(--muted-foreground)] font-mono text-sm">{ticket.id} • Created on {new Date(ticket.createdAt).toLocaleDateString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Metadata */}
        <div className="md:col-span-3 space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-[var(--muted-foreground)]">Request Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <p className="text-[var(--muted-foreground)] mb-1 flex items-center gap-2"><User className="w-3.5 h-3.5" /> Requester</p>
                <p className="font-medium">{ticket.creator.firstName} {ticket.creator.lastName}</p>
              </div>
              <div>
                <p className="text-[var(--muted-foreground)] mb-1 flex items-center gap-2"><Building className="w-3.5 h-3.5" /> Type</p>
                <p className="font-medium">{ticket.type.name}</p>
              </div>
              <div>
                <p className="text-[var(--muted-foreground)] mb-1 flex items-center gap-2"><ShieldAlert className="w-3.5 h-3.5" /> Priority</p>
                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--destructive)]/10 text-[var(--destructive)]">
                  {ticket.priority}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Middle Column: Timeline & Content */}
        <div className="md:col-span-6 space-y-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4 text-lg">Description</h3>
              <p className="text-sm leading-relaxed text-[var(--foreground)]">
                {ticket.description}
              </p>
              
              {ticket.ocrVerified && (
                <div className="mt-6 p-4 rounded-lg bg-green-500/10 border border-green-500/30">
                  <div className="flex items-center gap-2 text-green-500 font-semibold text-sm mb-1">
                    <Check className="w-4 h-4 bg-green-500 text-black rounded-full p-0.5" />
                    Medical Document Verified via EasyOCR Engine
                  </div>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    {ticket.ocrSummary || "EasyOCR document verification completed. Medical proof keywords matched."}
                  </p>
                </div>
              )}

              {ticket.attachments && ticket.attachments.length > 0 && (
                <div className="mt-6 pt-4 border-t border-[var(--border)]">
                  <h4 className="text-xs font-medium text-[var(--muted-foreground)] mb-3">ATTACHMENTS ({ticket.attachments.length})</h4>
                  {ticket.attachments.map((file: any) => (
                    <div key={file.id} className="flex items-center gap-3 p-3 rounded-md border border-[var(--border)] bg-[var(--muted)]/50 w-max mt-2">
                      <FileText className="w-5 h-5 text-[var(--primary)]" />
                      <div>
                        <p className="text-xs font-medium">{file.filename}</p>
                        <p className="text-[10px] text-[var(--muted-foreground)]">{(file.size / 1024).toFixed(1)} KB</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Actions */}
        <div className="md:col-span-3 space-y-6">
          <Card className="border-[var(--primary)]/50 shadow-[0_0_15px_rgba(var(--color-primary-rgb),0.1)]">
            <CardHeader className="pb-3 bg-[var(--primary)]/5">
              <CardTitle className="text-sm font-semibold text-[var(--primary)]">Status Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-4">
              {canApprove ? (
                <>
                  <p className="text-xs text-[var(--muted-foreground)] mb-4">You are the assigned approver for this workflow step.</p>
                  <Button onClick={handleApprove} className="w-full justify-start bg-green-600 hover:bg-green-700 text-white">
                    <Check className="w-4 h-4 mr-2" /> Approve Request
                  </Button>
                  <Button variant="destructive" className="w-full justify-start">
                    <X className="w-4 h-4 mr-2" /> Reject Request
                  </Button>
                </>
              ) : ticket.status === 'APPROVED' ? (
                <div className="p-4 bg-green-500/10 text-green-600 rounded-md border border-green-500/20 text-center font-medium text-sm">
                  This request has been fully approved.
                </div>
              ) : (
                <div className="p-4 bg-[var(--muted)] text-[var(--muted-foreground)] rounded-md border border-[var(--border)] text-center text-sm">
                  {isCreator ? "Awaiting approval from your manager." : "You do not have permission to approve this ticket."}
                </div>
              )}
            </CardContent>
          </Card>
          
          <div className="text-xs text-[var(--muted-foreground)] p-4 rounded bg-[var(--muted)]">
            <p className="font-semibold mb-1 text-[var(--foreground)]">Audit Log Rule</p>
            Every action taken here is immutably logged and VAPT compliant. Self-approvals are strictly blocked.
          </div>
        </div>

      </div>
    </div>
  );
}
