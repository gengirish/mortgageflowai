"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardList,
  FileText,
  Brain,
  LogOut,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";

const NAV_ITEMS = [
  { id: "pipeline", label: "Pipeline", icon: LayoutDashboard },
  { id: "applications", label: "Applications", icon: ClipboardList },
  { id: "documents", label: "Document Tracker", icon: FileText, tier: "Starter" },
  { id: "analyzer", label: "AI Analyzer", icon: Brain, tier: "Growth" },
];

export function Sidebar() {
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || "pipeline";
  const { user, logout } = useAuth();

  return (
    <aside className="w-64 bg-slate-900 min-h-screen flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-indigo-600 p-1.5">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold text-sm leading-tight">MortgageFlowAI</h1>
            <p className="text-slate-400 text-xs">AI-Powered Processing</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <Link
              key={item.id}
              href={`/dashboard?tab=${item.id}`}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-indigo-600 text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="flex-1">{item.label}</span>
              {item.tier && !isActive && (
                <span className="text-xs bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded">
                  {item.tier}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-700">
        {user && (
          <div className="mb-3 px-3">
            <p className="text-xs text-slate-400 truncate">{user.email}</p>
            <p className="text-xs text-indigo-400 capitalize font-medium">{user.plan} plan</p>
          </div>
        )}
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-400 hover:bg-slate-800 hover:text-white transition-colors w-full"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </div>
    </aside>
  );
}
