"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { submitComplaint } from '@/app/actions';

export function AnonymousComplaintForm() {
  const [description, setDescription] = useState('');
  const [type, setType] = useState('Dissatisfaction');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    const res = await submitComplaint(description, type);
    
    if (res.error) {
      setStatus('error');
    } else {
      setStatus('success');
      setDescription('');
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Submit Anonymous Complaint</CardTitle>
      </CardHeader>
      <CardContent>
        {status === 'success' && (
          <div className="mb-4 p-3 bg-green-500/10 text-green-500 rounded-md text-sm border border-green-500/20">
            Complaint submitted securely and anonymously.
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-[var(--foreground)]">Complaint Type</label>
            <select 
              className="w-full p-2 rounded-md bg-[var(--background)] border border-[var(--border)]"
              value={type} 
              onChange={e => setType(e.target.value)}
            >
              <option value="Dissatisfaction">Dissatisfactory Work</option>
              <option value="POSH">POSH (Sexual Harassment)</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-[var(--foreground)]">Details (Anonymous)</label>
            <textarea 
              required
              className="w-full p-2 rounded-md min-h-[100px] bg-[var(--background)] border border-[var(--border)]"
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Describe the incident or feedback in detail..."
            />
          </div>
          <Button type="submit" disabled={status === 'loading'} className="w-full">
            {status === 'loading' ? 'Submitting securely...' : 'Lodge Anonymous Complaint'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
