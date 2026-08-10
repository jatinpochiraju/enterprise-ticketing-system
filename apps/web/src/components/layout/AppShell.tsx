import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

export function AppShell({ children, session }: { children: React.ReactNode, session?: any }) {
  return (
    <div className="min-h-screen bg-[var(--background)] flex">
      <Sidebar session={session} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar session={session} />
        <main className="flex-1 overflow-y-auto bg-[var(--background)] p-6 md:p-12">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
