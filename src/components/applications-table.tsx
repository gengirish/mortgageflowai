"use client";

import { Application } from "@/lib/api";
import { Badge } from "@/components/ui/badge";

const STATUS_CONFIG: Record<string, { label: string; variant: "success" | "warning" | "info" | "default" | "secondary" }> = {
  closed: { label: "Funded", variant: "success" },
  approved: { label: "Approved", variant: "success" },
  underwriting: { label: "Underwriting", variant: "warning" },
  processing: { label: "Doc Review", variant: "info" },
  intake: { label: "Application", variant: "secondary" },
};

function formatCurrency(amount: number) {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)}Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function ApplicationsTable({ applications }: { applications: Application[] }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">#</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Borrower</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Loan Amount</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Type</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Days</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Assigned To</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {applications.map((app) => {
              const status = STATUS_CONFIG[app.status] || { label: app.status, variant: "default" as const };
              return (
                <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-indigo-600 font-medium">#{app.id}</td>
                  <td className="px-4 py-3 font-medium text-slate-900">{app.borrower_name}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900">{formatCurrency(app.loan_amount)}</td>
                  <td className="px-4 py-3 text-slate-600 capitalize">{app.loan_type.replace("_", " ")}</td>
                  <td className="px-4 py-3">
                    <Badge variant={status.variant}>{status.label}</Badge>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{app.days_in_pipeline}d</td>
                  <td className="px-4 py-3 text-slate-600">{app.assigned_to}</td>
                  <td className="px-4 py-3 text-slate-500">
                    {new Date(app.created_at).toLocaleDateString("en-IN")}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="px-4 py-3 border-t border-gray-100 bg-gray-50 text-xs text-slate-500">
        Showing {applications.length} applications
      </div>
    </div>
  );
}
