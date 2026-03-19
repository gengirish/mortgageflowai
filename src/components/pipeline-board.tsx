"use client";

import { Application } from "@/lib/api";
import { Badge } from "@/components/ui/badge";

const STAGES = [
  { id: "intake", label: "Application", color: "bg-slate-100" },
  { id: "processing", label: "Document Review", color: "bg-blue-50" },
  { id: "underwriting", label: "Underwriting", color: "bg-yellow-50" },
  { id: "approved", label: "Approval", color: "bg-green-50" },
  { id: "closed", label: "Funded", color: "bg-indigo-50" },
];

function formatCurrency(amount: number) {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)}Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
  return `₹${amount.toLocaleString("en-IN")}`;
}

function LoanCard({ app }: { app: Application }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-3 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-2">
        <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
          #{app.id}
        </span>
        <span className="text-xs text-slate-400">{app.days_in_pipeline}d</span>
      </div>
      <p className="text-sm font-semibold text-slate-900 mb-1">{app.borrower_name}</p>
      <p className="text-sm font-medium text-indigo-600">{formatCurrency(app.loan_amount)}</p>
      <p className="text-xs text-slate-500 mt-1 capitalize">{app.loan_type.replace("_", " ")}</p>
      {app.assigned_to && (
        <div className="mt-2 flex items-center gap-1">
          <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-xs text-slate-600">
            {app.assigned_to.charAt(0)}
          </div>
          <span className="text-xs text-slate-500">{app.assigned_to}</span>
        </div>
      )}
    </div>
  );
}

export function PipelineBoard({ applications }: { applications: Application[] }) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {STAGES.map((stage) => {
        const stageApps = applications.filter((a) => a.status === stage.id);
        return (
          <div key={stage.id} className="flex-shrink-0 w-60">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-700">{stage.label}</h3>
              <span className="text-xs bg-slate-200 text-slate-600 rounded-full px-2 py-0.5 font-medium">
                {stageApps.length}
              </span>
            </div>
            <div className={`rounded-xl p-2 space-y-2 min-h-[200px] ${stage.color}`}>
              {stageApps.length === 0 ? (
                <div className="flex items-center justify-center h-20 text-xs text-slate-400">
                  No applications
                </div>
              ) : (
                stageApps.map((app) => <LoanCard key={app.id} app={app} />)
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
