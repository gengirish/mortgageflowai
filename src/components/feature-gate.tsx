"use client";

import { Lock } from "lucide-react";
import { usePlan } from "@/hooks/use-plan";

const PLAN_LABELS: Record<string, string> = {
  free: "Free",
  starter: "Solo Broker ($199/mo)",
  growth: "Team ($399/mo)",
  enterprise: "Brokerage ($699/mo)",
};

interface FeatureGateProps {
  feature: "document_tracker" | "ai_analyzer" | "reports";
  children: React.ReactNode;
}

export function FeatureGate({ feature, children }: FeatureGateProps) {
  const { hasAccess, getRequiredPlan } = usePlan();

  if (hasAccess(feature)) {
    return <>{children}</>;
  }

  const required = getRequiredPlan(feature);

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-8">
      <div className="rounded-full bg-indigo-100 p-4 mb-4">
        <Lock className="w-8 h-8 text-indigo-600" />
      </div>
      <h3 className="text-xl font-semibold text-slate-900 mb-2">
        Upgrade to unlock this feature
      </h3>
      <p className="text-slate-500 mb-6 max-w-sm">
        This feature is available on the{" "}
        <span className="font-medium text-indigo-600">{PLAN_LABELS[required]}</span>{" "}
        plan and above.
      </p>
      <a
        href="/login"
        className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
      >
        Upgrade Plan
      </a>
    </div>
  );
}
