"use client";

import { useState } from "react";
import { CheckCircle2, Circle, FileText, ChevronDown, ChevronRight } from "lucide-react";
import { Application } from "@/lib/api";
import { cn } from "@/lib/utils";

const REQUIRED_DOCS = [
  "Aadhaar Card / PAN Card",
  "Salary Slips (last 3 months)",
  "Bank Statements (last 6 months)",
  "Form 16 / ITR (last 2 years)",
  "Property Sale Agreement",
  "Property Valuation Report",
  "Employment Certificate",
  "Credit Report Consent",
];

function DocChecklist({ applicationId }: { applicationId: number }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (doc: string) => {
    setChecked((prev) => ({ ...prev, [doc]: !prev[doc] }));
  };

  const completedCount = Object.values(checked).filter(Boolean).length;
  const progress = Math.round((completedCount / REQUIRED_DOCS.length) * 100);

  return (
    <div className="space-y-2 mt-3">
      <div className="flex items-center gap-3 mb-3">
        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-600 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs font-medium text-slate-600 w-16 text-right">
          {completedCount}/{REQUIRED_DOCS.length} docs
        </span>
      </div>
      {REQUIRED_DOCS.map((doc) => (
        <button
          key={doc}
          onClick={() => toggle(doc)}
          className="flex items-center gap-3 w-full text-left p-2 rounded-lg hover:bg-gray-50 transition-colors"
        >
          {checked[doc] ? (
            <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
          ) : (
            <Circle className="w-4 h-4 text-slate-300 flex-shrink-0" />
          )}
          <span className={cn("text-sm", checked[doc] ? "line-through text-slate-400" : "text-slate-700")}>
            {doc}
          </span>
        </button>
      ))}
    </div>
  );
}

export function DocumentTracker({ applications }: { applications: Application[] }) {
  const [expanded, setExpanded] = useState<number | null>(applications[0]?.id || null);

  return (
    <div className="space-y-3">
      {applications.map((app) => (
        <div key={app.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <button
            onClick={() => setExpanded(expanded === app.id ? null : app.id)}
            className="flex items-center justify-between w-full px-5 py-4 text-left hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <FileText className="w-4 h-4 text-indigo-600" />
              <div>
                <p className="text-sm font-semibold text-slate-900">{app.borrower_name}</p>
                <p className="text-xs text-slate-500">
                  ₹{(app.loan_amount / 100000).toFixed(1)}L — {app.loan_type.replace("_", " ")}
                </p>
              </div>
            </div>
            {expanded === app.id ? (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronRight className="w-4 h-4 text-slate-400" />
            )}
          </button>
          {expanded === app.id && (
            <div className="px-5 pb-4">
              <DocChecklist applicationId={app.id} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
