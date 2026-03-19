"use client";

import { useAuth } from "./use-auth";

type Feature = "dashboard" | "pipeline" | "applications" | "document_tracker" | "ai_analyzer" | "reports";
type Tier = "free" | "starter" | "growth" | "enterprise";

const FEATURE_TIERS: Record<Feature, Tier> = {
  dashboard: "free",
  pipeline: "free",
  applications: "free",
  document_tracker: "starter",
  ai_analyzer: "growth",
  reports: "enterprise",
};

const TIER_ORDER: Tier[] = ["free", "starter", "growth", "enterprise"];

export function usePlan() {
  const { user } = useAuth();
  const userPlan = (user?.plan || "free") as Tier;

  const hasAccess = (feature: Feature): boolean => {
    const required = FEATURE_TIERS[feature];
    return TIER_ORDER.indexOf(userPlan) >= TIER_ORDER.indexOf(required);
  };

  const getRequiredPlan = (feature: Feature): Tier => {
    return FEATURE_TIERS[feature];
  };

  return { plan: userPlan, hasAccess, getRequiredPlan };
}
