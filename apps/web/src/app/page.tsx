"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Shield, GitMerge, Activity, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] overflow-hidden relative flex flex-col items-center justify-center p-6">
      {/* Animated gradient mesh background placeholder */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[var(--primary)] blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[var(--secondary)] blur-[120px] mix-blend-screen" />
      </div>

      <div className="z-10 max-w-5xl w-full flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--primary)]/10 border border-[var(--primary)]/20 mb-8">
            <Shield className="w-4 h-4 text-[var(--primary)]" />
            <span className="text-sm font-medium text-[var(--primary)]">VAPT Compliant Enterprise Security</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-[var(--foreground)]">
            Workflow Management, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]">
              Uncompromised.
            </span>
          </h1>
          <p className="text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto mb-10">
            Replace fragmented email approvals with a secure, centralized, and observable ticketing platform designed for high-stakes enterprise environments.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/login/user">
              <Button size="lg" className="h-12 px-8 text-base bg-[var(--primary)] hover:bg-[var(--primary)]/90 text-[var(--primary-foreground)]">
                Employee Login <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/login/admin">
              <Button variant="outline" size="lg" className="h-12 px-8 text-base border-[var(--primary)]/50 hover:bg-[var(--primary)]/10">
                Admin Portal
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Bento Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 w-full"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="md:col-span-2 rounded-2xl bg-[var(--card)] border border-[var(--border)] p-8 text-left relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--primary)]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-[var(--primary)]/10 transition-colors" />
            <GitMerge className="w-10 h-10 text-[var(--primary)] mb-6" />
            <h3 className="text-2xl font-semibold mb-3">Visual Workflow Builder</h3>
            <p className="text-[var(--muted-foreground)]">Design complex multi-step approval routing with zero code. Define strict SLA constraints and automated escalations.</p>
          </div>
          
          <div className="rounded-2xl bg-[var(--card)] border border-[var(--border)] p-8 text-left relative overflow-hidden group">
             <div className="absolute bottom-0 right-0 w-32 h-32 bg-[var(--destructive)]/5 rounded-full blur-2xl translate-y-1/2 translate-x-1/4 group-hover:bg-[var(--destructive)]/10 transition-colors" />
            <Shield className="w-10 h-10 text-[var(--destructive)] mb-6" />
            <h3 className="text-xl font-semibold mb-3">RBAC Native</h3>
            <p className="text-[var(--muted-foreground)]">Granular permissions, strict data isolation, and HttpOnly JWT sessions.</p>
          </div>

          <div className="rounded-2xl bg-[var(--card)] border border-[var(--border)] p-8 text-left relative overflow-hidden group">
             <div className="absolute top-1/2 left-0 w-40 h-40 bg-[var(--accent)]/5 rounded-full blur-2xl -translate-y-1/2 -translate-x-1/2 group-hover:bg-[var(--accent)]/10 transition-colors" />
            <Activity className="w-10 h-10 text-[var(--accent)] mb-6" />
            <h3 className="text-xl font-semibold mb-3">Full Observability</h3>
            <p className="text-[var(--muted-foreground)]">Immutable audit logs for every state change and access attempt.</p>
          </div>

          <div className="md:col-span-2 rounded-2xl bg-[var(--card)] border border-[var(--border)] p-8 flex items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]" />
             <p className="text-[var(--muted-foreground)] font-mono text-sm relative z-10">
               {`// Simulated System Log\n`}
               {`[INFO] Request #TKT-4892 created by employee@domain.com\n`}
               {`[WARN] Evaluating SLA constraint (4h remaining)\n`}
               {`[SEC] Auth check passed: req.user.role === 'MANAGER'\n`}
               {`[INFO] Workflow step 2 APPROVED.`}
             </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
