"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, ArrowRight, LockKeyhole } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function UserLoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    const formData = new FormData(e.target as HTMLFormElement);
    const { loginAction } = await import('@/app/actions');
    const result = await loginAction(formData);
    
    if (result.error) {
      setError(result.error);
      setIsLoading(false);
    } else {
      window.location.href = '/dashboard';
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background)] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--primary)] to-transparent opacity-20" />
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md z-10">
        <div className="flex justify-center mb-6">
          <div className="w-12 h-12 rounded-lg bg-[var(--primary)]/10 border border-[var(--primary)]/20 flex items-center justify-center">
            <LockKeyhole className="w-6 h-6 text-[var(--primary)]" />
          </div>
        </div>
        <h2 className="text-center text-3xl font-bold tracking-tight text-[var(--foreground)]">
          Employee Portal Login
        </h2>
        <p className="mt-2 text-center text-sm text-[var(--muted-foreground)]">
          Secure Identity Access Management
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10">
        <div className="bg-[var(--card)] py-8 px-4 shadow-xl shadow-black/40 sm:rounded-xl sm:px-10 border border-[var(--border)]">
          
          <div className="mb-6 flex items-center gap-2 p-3 rounded-md bg-[var(--secondary)]/10 border border-[var(--secondary)]/20">
            <Shield className="w-4 h-4 text-[var(--secondary)]" />
            <span className="text-xs font-medium text-[var(--secondary)]">End-to-End Encrypted Connection</span>
          </div>

          {error && (
            <div className="mb-6 p-3 rounded-md bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-medium">
              {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[var(--foreground)]">
                Enterprise Email
              </label>
              <div className="mt-1">
                <Input 
                  id="email" 
                  name="email" 
                  type="email" 
                  autoComplete="email" 
                  required 
                  placeholder="employee@enterprise.local"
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
              <Button type="submit" className="w-full h-11" disabled={isLoading}>
                {isLoading ? 'Authenticating...' : 'Sign in securely'}
                {!isLoading && <ArrowRight className="ml-2 w-4 h-4" />}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
