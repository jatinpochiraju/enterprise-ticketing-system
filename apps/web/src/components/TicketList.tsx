"use client";

import { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { getDashboardTickets, getSession } from '@/app/actions';

export function TicketList() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const sess = await getSession();
      setSession(sess);
      const t = await getDashboardTickets();
      setTickets(t);
    }
    load();
  }, []);

  if (!session) return null;

  return (
    <Card className="md:col-span-4">
      <CardHeader>
        <CardTitle>
          {session.roles.includes('ADMIN') ? 'All Company Tickets (Admin View)' : 
           session.roles.includes('MANAGER') ? 'Team Tickets' : 'My Tickets'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {tickets.length === 0 ? (
            <p className="text-sm text-[var(--muted-foreground)]">No tickets found.</p>
          ) : (
            tickets.map((ticket, i) => (
              <div key={ticket.id} className="p-4 border border-[var(--border)] rounded-md bg-[var(--background)]">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-[var(--foreground)]">{ticket.title}</h4>
                  <span className={`text-xs px-2 py-1 rounded-full ${ticket.isAnonymous ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'}`}>
                    {ticket.isAnonymous ? 'Anonymous' : ticket.type.name}
                  </span>
                </div>
                <p className="text-sm text-[var(--muted-foreground)] mb-2">{ticket.description}</p>
                <div className="flex justify-between text-xs text-[var(--muted-foreground)]">
                  <span>
                    Raised by: {ticket.creator.firstName} {ticket.creator.lastName}
                    {ticket.isAnonymous && session.roles.includes('ADMIN') && ' (Admin Unmasked)'}
                  </span>
                  <span>{new Date(ticket.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
