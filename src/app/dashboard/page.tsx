"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  TrendingUp,
  Clock,
  CheckCircle,
  DollarSign,
} from "lucide-react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { PipelineBoard } from "@/components/pipeline-board";
import { ApplicationsTable } from "@/components/applications-table";
import { DocumentTracker } from "@/components/document-tracker";
import { AIAnalyzer } from "@/components/ai-analyzer";
import { FeatureGate } from "@/components/feature-gate";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { fetchApplications, type Application } from "@/lib/api";

const STATS = [
  { label: "Total Applications", value: "8", icon: TrendingUp, color: "text-indigo-600", bg: "bg-indigo-50" },
  { label: "Avg Processing Time", value: "5.2 days", icon: Clock, color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Approval Rate", value: "78%", icon: CheckCircle, color: "text-green-600", bg: "bg-green-50" },
  { label: "Pipeline Value", value: "₹2.8Cr", icon: DollarSign, color: "text-purple-600", bg: "bg-purple-50" },
];

function DashboardContent() {
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") || "pipeline";
  const router = useRouter();
  const { user, loading } = useAuth();
  const [applications, setApplications] = useState<Application[]>([]);
  const [appsLoading, setAppsLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    fetchApplications().then((data) => {
      setApplications(data);
      setAppsLoading(false);
    });
  }, []);

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm text-slate-500">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header tab={tab} />
        <main className="flex-1 p-6 overflow-auto">
          {/* Stats cards — always visible */}
          {tab === "pipeline" && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <Card key={stat.label}>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className={`rounded-lg p-2 ${stat.bg}`}>
                          <Icon className={`w-5 h-5 ${stat.color}`} />
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">{stat.label}</p>
                          <p className="text-lg font-bold text-slate-900">{stat.value}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}

          {appsLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <>
              {tab === "pipeline" && (
                <div>
                  <h3 className="text-base font-semibold text-slate-900 mb-4">Loan Pipeline</h3>
                  <PipelineBoard applications={applications} />
                </div>
              )}

              {tab === "applications" && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-semibold text-slate-900">All Applications</h3>
                    <span className="text-sm text-slate-500">{applications.length} total</span>
                  </div>
                  <ApplicationsTable applications={applications} />
                </div>
              )}

              {tab === "documents" && (
                <FeatureGate feature="document_tracker">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 mb-4">Document Tracker</h3>
                    <DocumentTracker applications={applications} />
                  </div>
                </FeatureGate>
              )}

              {tab === "analyzer" && (
                <FeatureGate feature="ai_analyzer">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 mb-4">AI Risk Analyzer</h3>
                    <AIAnalyzer applications={applications} />
                  </div>
                </FeatureGate>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <DashboardContent />
    </Suspense>
  );
}
