"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, MoreHorizontal, UserCog } from 'lucide-react';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: string;
};

const mockUsers: User[] = [
  { id: '1', name: 'Admin System', email: 'admin@enterprise.local', role: 'ADMIN', department: 'IT', status: 'Active' },
  { id: '2', name: 'Alice Smith', email: 'alice@enterprise.local', role: 'MANAGER', department: 'Engineering', status: 'Active' },
  { id: '3', name: 'Bob Jones', email: 'bob@enterprise.local', role: 'EMPLOYEE', department: 'Sales', status: 'Inactive' },
  { id: '4', name: 'Charlie Day', email: 'charlie@enterprise.local', role: 'HR', department: 'Human Resources', status: 'Active' },
];

const columnHelper = createColumnHelper<User>();

const columns = [
  columnHelper.accessor('name', {
    header: 'Name',
    cell: info => <span className="font-medium">{info.getValue()}</span>,
  }),
  columnHelper.accessor('email', {
    header: 'Email',
    cell: info => <span className="text-[var(--muted-foreground)]">{info.getValue()}</span>,
  }),
  columnHelper.accessor('role', {
    header: 'Role',
    cell: info => (
      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/20">
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor('department', {
    header: 'Department',
    cell: info => info.getValue(),
  }),
  columnHelper.accessor('status', {
    header: 'Status',
    cell: info => (
      <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium border ${
        info.getValue() === 'Active' 
          ? 'bg-green-500/10 text-green-500 border-green-500/20' 
          : 'bg-red-500/10 text-red-500 border-red-500/20'
      }`}>
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.display({
    id: 'actions',
    cell: () => (
      <Button variant="ghost" size="icon" className="h-8 w-8">
        <MoreHorizontal className="h-4 w-4" />
      </Button>
    ),
  }),
];

export default function UserManagementPage() {
  const [data] = useState(() => [...mockUsers]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">User Management</h2>
          <p className="text-[var(--muted-foreground)]">Manage enterprise identities, roles, and access controls.</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" /> New User
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <CardTitle className="text-lg">Directory</CardTitle>
          <div className="w-72">
            <Input placeholder="Filter users..." className="h-9 bg-[var(--background)]" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-[var(--border)] overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-[var(--muted)] border-b border-[var(--border)]">
                {table.getHeaderGroups().map(headerGroup => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map(header => (
                      <th key={header.id} className="px-4 py-3 font-medium text-[var(--muted-foreground)]">
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {table.getRowModel().rows.map(row => (
                  <tr key={row.id} className="hover:bg-[var(--muted)]/50 transition-colors">
                    {row.getVisibleCells().map(cell => (
                      <td key={cell.id} className="px-4 py-3">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
