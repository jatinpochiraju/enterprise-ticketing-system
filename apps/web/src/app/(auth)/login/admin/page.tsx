"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldAlert, ArrowRight, LockKeyhole } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function AdminLoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate JWT Auth flow
    setTimeout(() => {
      router.push('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[var(--background)] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--destructive)] to-transparent opacity-30" />
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md z-10">
        <div className="flex justify-center mb-6">
          <div className="w-12 h-12 rounded-lg bg-[var(--destructive)]/10 border border-[var(--destructive)]/20 flex items-center justify-center">
            <LockKeyhole className="w-6 h-6 text-[var(--destructive)]" />
          </div>
        </div>
        <h2 className="text-center text-3xl font-bold tracking-tight text-[var(--foreground)]">
          Admin Portal Login
        </h2>
        <p className="mt-2 text-center text-sm text-[var(--muted-foreground)]">
          Elevated Enterprise Access
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10">
        <div className="bg-[var(--card)] py-8 px-4 shadow-xl shadow-black/40 sm:rounded-xl sm:px-10 border border-[var(--border)] border-t-[var(--destructive)]/50 border-t-2">
          
          <div className="mb-6 flex items-center gap-2 p-3 rounded-md bg-[var(--destructive)]/10 border border-[var(--destructive)]/20">
            <ShieldAlert className="w-4 h-4 text-[var(--destructive)]" />
            <span className="text-xs font-medium text-[var(--destructive)]">High Security Zone - All actions logged</span>
          </div>

          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[var(--foreground)]">
                Administrator Email
              </label>
              <div className="mt-1">
                <Input 
                  id="email" 
                  name="email" 
                  type="email" 
                  autoComplete="email" 
                  required 
                  placeholder="admin@enterprise.local"
                  className="bg-[var(--background)]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[var(--foreground)]">
                Password
              </label>
              <div className="mt-1">
                <Input 
                  id="password" 
                  name="password" 
                  type="password" 
                  autoComplete="current-password" 
                  required 
                  placeholder="••••••••••••••••"
                  className="bg-[var(--background)]"
                />
              </div>
            </div>

            <div>
              <Button type="submit" variant="destructive" className="w-full h-11" disabled={isLoading}>
                {isLoading ? 'Authenticating...' : 'Sign in as Administrator'}
                {!isLoading && <ArrowRight className="ml-2 w-4 h-4" />}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
