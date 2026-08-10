"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight, ArrowLeft, UploadCloud, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function CreateTicketWizard() {
  const router = useRouter();
  const [fileInfo, setFileInfo] = useState<File | null>(null);
  const [type, setType] = useState('Personal Leave');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleNext = () => {
    setError(null);
    if (step === 1 && !title.trim()) {
      setError('Please enter a Title / Reason Summary before proceeding.');
      return;
    }
    if (step === 2 && !description.trim()) {
      setError('Please enter a Description before proceeding to approval preview.');
      return;
    }
    setStep((s) => Math.min(s + 1, 3));
  };

  const handlePrev = () => {
    setError(null);
    setStep((s) => Math.max(s - 1, 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim() || !description.trim()) {
      setError('Title and Description are required. Please go back and complete all steps.');
      return;
    }

    setIsSubmitting(true);
    
    const formData = new FormData(e.target as HTMLFormElement);
    if (fileInfo) {
      formData.append('file', fileInfo);
    }
    
    const { createTicket } = await import('@/app/actions');
    const result = await createTicket(formData);
    
    if (result.success) {
      window.location.href = `/tickets/${result.ticketId}`;
    } else {
      setIsSubmitting(false);
      setError(result.error || 'Failed to submit ticket');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight mb-2">Create Ticket</h2>
        <p className="text-[var(--muted-foreground)]">Submit a request or leave application into the enterprise workflow.</p>
      </div>

      <div className="flex items-center justify-between relative mb-12">
        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-[var(--border)] -z-10 -translate-y-1/2" />
        <div className="absolute top-1/2 left-0 h-[2px] bg-[var(--primary)] -z-10 -translate-y-1/2 transition-all duration-300" style={{ width: `${((step - 1) / 2) * 100}%` }} />
        
        {[1, 2, 3].map((num) => (
          <div key={num} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 bg-[var(--background)] transition-colors
            ${step >= num ? 'border-[var(--primary)] text-[var(--primary)]' : 'border-[var(--border)] text-[var(--muted-foreground)]'}
            ${step === num ? 'bg-[var(--primary)] text-[var(--primary-foreground)]' : ''}
          `}>
            {step > num ? <CheckCircle2 className="w-5 h-5" /> : num}
          </div>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            {step === 1 && "Step 1: Request Details"}
            {step === 2 && "Step 2: Description & Attachments"}
            {step === 3 && "Step 3: Approval Preview"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">

          {error && (
            <div className="p-3 rounded-md bg-red-500/10 border border-red-500/30 text-red-500 text-sm font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}
          
          <div className={step === 1 ? 'block' : 'hidden'}>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Title / Reason Summary <span className="text-red-500">*</span></label>
                <Input 
                  name="title" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="E.g., Medical emergency or Mouse Replacement" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Request Type</label>
                  <select 
                    name="type" 
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none"
                  >
                    <option>Personal Leave</option>
                    <option>Sick Leave</option>
                    <option>Vacation</option>
                    <option>Hardware Request</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Priority</label>
                  <select name="priority" className="flex h-10 w-full rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none">
                    <option value="MEDIUM">STANDARD</option>
                    <option value="HIGH">HIGH</option>
                    <option value="URGENT">URGENT</option>
                    <option value="LOW">LOW</option>
                  </select>
                </div>
              </div>
              {type === 'Hardware Request' && (
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Estimated Cost (Auto-approval under 5000)</label>
                  <Input type="number" name="estimatedCost" defaultValue="0" />
                </div>
              )}
            </div>
          </div>

          <div className={step === 2 ? 'block' : 'hidden'}>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Description <span className="text-red-500">*</span></label>
                <textarea 
                  name="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full h-32 p-3 bg-[var(--background)] border border-[var(--border)] rounded-md resize-none focus-visible:outline-none text-sm"
                  placeholder="Provide detailed justification for the request..."
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-1.5 block">Attachments</label>
                <div className="border-2 border-dashed border-[var(--border)] rounded-lg p-8 flex flex-col items-center justify-center text-[var(--muted-foreground)] hover:bg-[var(--muted)]/50 transition-colors relative">
                  <Input 
                    type="file" 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                    onChange={(e) => setFileInfo(e.target.files?.[0] || null)}
                  />
                  {fileInfo ? (
                    <div className="text-center">
                      <FileText className="w-8 h-8 mb-3 text-[var(--primary)] mx-auto" />
                      <p className="text-sm font-medium text-[var(--foreground)]">{fileInfo.name}</p>
                    </div>
                  ) : (
                    <div className="text-center">
                      <UploadCloud className="w-8 h-8 mb-3 text-[var(--primary)] mx-auto" />
                      <p className="text-sm font-medium text-[var(--foreground)]">Click to upload or drag and drop</p>
                      <p className="text-xs mt-1">PDF, DOCX, JPG or PNG (max. 10MB)</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className={step === 3 ? 'block' : 'hidden'}>
            <div className="space-y-6">
              <div className="p-4 rounded-lg bg-[var(--primary)]/5 border border-[var(--primary)]/20">
                <h4 className="font-semibold text-[var(--primary)] mb-1">Estimated SLA</h4>
                <p className="text-sm text-[var(--muted-foreground)]">Response: 4 hours | Resolution: 24 hours</p>
              </div>

              <div>
                <h4 className="font-medium mb-4">Approval Workflow Preview</h4>
                <div className="space-y-0 relative">
                  <div className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-[var(--border)]" />
                  {[
                    { role: 'Employee', user: 'You (Creator)', action: 'Submits Request' },
                    { role: 'Direct Manager', user: 'Manager', action: 'Approval Required' },
                    { role: 'HR Personnel', user: 'HR Team', action: 'Final Approval' },
                  ].map((stepItem, i) => (
                    <div key={i} className="flex gap-4 relative py-3">
                      <div className="w-8 h-8 rounded-full bg-[var(--card)] border-2 border-[var(--primary)] shrink-0 z-10 flex items-center justify-center">
                        <div className="w-2.5 h-2.5 rounded-full bg-[var(--primary)]" />
                      </div>
                      <div className="pt-1">
                        <p className="text-sm font-medium">{stepItem.role} <span className="text-[10px] ml-2 px-1.5 py-0.5 rounded bg-[var(--muted)] text-[var(--muted-foreground)]">{stepItem.action}</span></p>
                        <p className="text-xs text-[var(--muted-foreground)] mt-1">{stepItem.user}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4 border-t border-[var(--border)] mt-8">
            {step > 1 && (
              <Button type="button" variant="outline" onClick={handlePrev}>
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </Button>
            )}
            {step === 1 && <div />}
            
            {step < 3 ? (
              <Button type="button" onClick={handleNext}>
                Continue <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Request'} 
                {!isSubmitting && <CheckCircle2 className="w-4 h-4 ml-2" />}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </form>
  );
}
