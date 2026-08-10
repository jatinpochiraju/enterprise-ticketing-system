import { getCompanyTree } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, UserCircle2, Briefcase, Star } from 'lucide-react';

export default async function CompanyTreePage() {
  const departments = await getCompanyTree();

  if (!departments) {
    return (
      <div className="p-12 text-center max-w-md mx-auto space-y-4">
        <div className="text-lg font-semibold">Session Expired or Not Logged In</div>
        <p className="text-sm text-[var(--muted-foreground)]">Please log in with an active enterprise account to view the organizational structure.</p>
        <a href="/login/user" className="inline-block px-4 py-2 bg-[var(--primary)] text-[var(--primary-foreground)] text-sm font-medium rounded-md hover:bg-[var(--primary)]/90 transition-colors">
          Go to Login Page
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight mb-2">Company Directory</h2>
        <p className="text-[var(--muted-foreground)]">Overview of our organizational structure and teams.</p>
      </div>

      <div className="grid gap-8">
        {departments.map(dept => {
          const managers = dept.users.filter(u => u.roles.some(r => r.role.name === 'MANAGER' || r.role.name === 'ADMIN'));
          const employees = dept.users.filter(u => !u.roles.some(r => r.role.name === 'MANAGER' || r.role.name === 'ADMIN'));

          return (
            <Card key={dept.id} className="overflow-hidden border-t-4 border-t-[var(--primary)]">
              <CardHeader className="bg-[var(--muted)]/50 pb-4">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <Building2 className="w-6 h-6 text-[var(--primary)]" />
                  {dept.name} Team
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-6">
                  {managers.length > 0 && (
                    <div>
                      <h4 className="text-sm font-bold text-[var(--muted-foreground)] uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Briefcase className="w-4 h-4" /> Leadership
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {managers.map(mgr => (
                          <div key={mgr.id} className="flex items-center gap-4 p-3 rounded-lg border border-[var(--border)] bg-[var(--background)]">
                            <div className="w-10 h-10 rounded-full bg-[var(--primary)]/10 flex items-center justify-center text-[var(--primary)]">
                              <Star className="w-5 h-5" />
                            </div>
                            <div>
                              <div className="font-semibold">{mgr.firstName} {mgr.lastName}</div>
                              <div className="text-xs text-[var(--muted-foreground)] truncate max-w-[150px]">{mgr.email}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {employees.length > 0 && (
                    <div>
                      <h4 className="text-sm font-bold text-[var(--muted-foreground)] uppercase tracking-wider mb-3 flex items-center gap-2">
                        <UserCircle2 className="w-4 h-4" /> Team Members
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {employees.map(emp => (
                          <div key={emp.id} className="flex items-center gap-4 p-3 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--muted)]/50 transition-colors">
                            <div className="w-10 h-10 rounded-full bg-[var(--muted)] flex items-center justify-center text-[var(--muted-foreground)]">
                              <UserCircle2 className="w-5 h-5" />
                            </div>
                            <div>
                              <div className="font-medium">{emp.firstName} {emp.lastName}</div>
                              <div className="text-xs text-[var(--muted-foreground)] truncate max-w-[150px]">{emp.email}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {managers.length === 0 && employees.length === 0 && (
                    <div className="text-sm text-[var(--muted-foreground)] italic">No team members assigned to this department yet.</div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
