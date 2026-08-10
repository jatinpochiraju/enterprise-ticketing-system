"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Bell, Search, UserCircle, Shield, LogOut, UserCheck } from 'lucide-react';
import { Input } from '../ui/input';
import { logoutAction } from '@/app/actions';

export function Navbar({ session }: { session?: any }) {
  const [showProfileCard, setShowProfileCard] = useState(false);

  const isLoggedIn = !!session?.userId;
  const isAdmin = session?.roles?.includes('ADMIN');
  const isManager = session?.roles?.includes('MANAGER');
  const displayRole = !isLoggedIn ? 'GUEST' : isAdmin ? 'ADMIN' : isManager ? 'MANAGER' : 'USER';

  return (
    <header className="h-16 border-b border-[var(--border)] bg-[var(--background)] px-6 flex items-center justify-between shrink-0 sticky top-0 z-10">
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
          <Input 
            placeholder="Search tickets, workflows, or users (Cmd+K)" 
            className="pl-9 bg-[var(--card)] border-none focus-visible:ring-1"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4 relative">
        <div className={`flex items-center gap-2 px-2.5 py-1 rounded-md border text-xs font-semibold tracking-wider ${
          !isLoggedIn ? 'bg-red-500/10 border-red-500/20 text-red-400' :
          isAdmin ? 'bg-[var(--primary)]/10 border-[var(--primary)]/30 text-[var(--primary)]' : 
          isManager ? 'bg-orange-500/10 border-orange-500/30 text-orange-500' :
          'bg-[var(--accent)]/10 border-[var(--accent)]/30 text-[var(--accent)]'
        }`}>
          <Shield className="w-3.5 h-3.5" />
          <span>{displayRole}</span>
        </div>
        
        <button 
          onClick={() => alert(isLoggedIn ? `Notifications: All caught up for ${session.name}` : "Please log in to view notifications.")}
          className="relative p-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
          title="Notifications"
        >
          <Bell className="w-5 h-5" />
          {isLoggedIn && <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[var(--destructive)]"></span>}
        </button>
        
        <div className="flex items-center gap-3 ml-2 pl-4 border-l border-[var(--border)] relative">
          <button 
            onClick={() => setShowProfileCard(!showProfileCard)} 
            className="flex items-center gap-2 p-1 rounded-full hover:bg-[var(--muted)] transition-colors" 
            title={isLoggedIn ? session.email : "Not logged in"}
          >
            <UserCircle className={`w-7 h-7 ${isLoggedIn ? 'text-[var(--primary)]' : 'text-[var(--muted-foreground)]'}`} />
          </button>

          {/* Profile Card Popup */}
          {showProfileCard && (
            <div className="absolute right-0 top-10 w-72 bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center gap-3 pb-3 mb-3 border-b border-[var(--border)]">
                <div className="w-10 h-10 rounded-full bg-[var(--primary)]/20 flex items-center justify-center text-[var(--primary)] font-bold">
                  {isLoggedIn ? session.name?.[0] : '?'}
                </div>
                <div className="overflow-hidden">
                  <h4 className="text-sm font-semibold truncate">{isLoggedIn ? session.name : 'Guest User'}</h4>
                  <p className="text-xs text-[var(--muted-foreground)] truncate">{isLoggedIn ? session.email : 'Not Logged In'}</p>
                </div>
              </div>
              
              <div className="space-y-2 text-xs text-[var(--muted-foreground)]">
                <div className="flex justify-between">
                  <span>Role:</span>
                  <span className="font-medium text-[var(--foreground)]">{session?.roles?.join(', ') || 'None'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Status:</span>
                  <span className={`font-medium ${isLoggedIn ? 'text-green-500' : 'text-red-400'}`}>
                    {isLoggedIn ? 'Authenticated' : 'Logged Out'}
                  </span>
                </div>
              </div>

              {!isLoggedIn ? (
                <Link href="/login/user" className="mt-4 block w-full text-center py-2 bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-semibold rounded-md">
                  Log In Now
                </Link>
              ) : (
                <form action={logoutAction} className="mt-4">
                  <button type="submit" className="w-full py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 text-xs font-semibold rounded-md flex items-center justify-center gap-2 transition-colors">
                    <LogOut className="w-3.5 h-3.5" /> Sign Out
                  </button>
                </form>
              )}
            </div>
          )}

          {isLoggedIn ? (
            <form action={logoutAction}>
              <button type="submit" className="text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--destructive)] transition-colors flex items-center gap-1">
                <LogOut className="w-3.5 h-3.5" /> Logout
              </button>
            </form>
          ) : (
            <Link href="/login/user" className="text-xs font-semibold text-[var(--primary)] hover:underline">
              Log In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
