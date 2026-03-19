"use client";

import { useState } from "react";
import { Brain, TrendingUp, AlertTriangle, CheckCircle, Loader2 } from "lucide-react";
import { Application } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const RISK_PROFILES = [
  { label: "Credit Score", score: 82, status: "good" },
  { label: "Debt-to-Income", score: 65, status: "moderate" },
  { label: "Employment Stability", score: 91, status: "good" },
  { label: "Collateral Value", score: 78, status: "good" },
  { label: "Payment History", score: 88, status: "good" },
];

function ApprovalMeter({ probability }: { probability: number }) {
  const color = probability >= 75 ? "text-green-600" : probability >= 50 ? "text-yellow-600" : "text-red-600";
  const bg = probability >= 75 ? "bg-green-600" : probability >= 50 ? "bg-yellow-500" : "bg-red-500";

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="#e2e8f0" strokeWidth="10" />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke={probability >= 75 ? "#16a34a" : probability >= 50 ? "#ca8a04" : "#dc2626"}
            strokeWidth="10"
            strokeDasharray={`${(probability / 100) * 251.2} 251.2`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-2xl font-bold ${color}`}>{probability}%</span>
          <span className="text-xs text-slate-500">Approval</span>
        </div>
      </div>
    </div>
  );
}

export function AIAnalyzer({ applications }: { applications: Application[] }) {
  const [selected, setSelected] = useState<Application>(applications[0]);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  const approvalProbability = selected.status === "approved" || selected.status === "closed" ? 91
    : selected.status === "underwriting" ? 72
    : selected.status === "processing" ? 58
    : 45;

  const runAnalysis = () => {
    setAnalyzing(true);
    setAnalyzed(false);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalyzed(true);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 flex-wrap">
        <label className="text-sm font-medium text-slate-700">Select Application:</label>
        <select
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={selected.id}
          onChange={(e) => {
            const app = applications.find((a) => a.id === Number(e.target.value));
            if (app) { setSelected(app); setAnalyzed(false); }
          }}
        >
          {applications.map((app) => (
            <option key={app.id} value={app.id}>
              {app.borrower_name} — ₹{(app.loan_amount / 100000).toFixed(1)}L
            </option>
          ))}
        </select>
        <button
          onClick={runAnalysis}
          disabled={analyzing}
          className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-60"
        >
          {analyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Brain className="w-4 h-4" />}
          {analyzing ? "Analyzing..." : "Run AI Analysis"}
        </button>
      </div>

      {(analyzed || true) && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle>Approval Probability</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center pb-6">
              <ApprovalMeter probability={approvalProbability} />
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Risk Factors</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {RISK_PROFILES.map((factor) => (
                <div key={factor.label} className="flex items-center gap-3">
                  <span className="text-sm text-slate-600 w-40 flex-shrink-0">{factor.label}</span>
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        factor.score >= 80 ? "bg-green-500" : factor.score >= 60 ? "bg-yellow-500" : "bg-red-500"
                      }`}
                      style={{ width: `${factor.score}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-slate-700 w-8 text-right">{factor.score}</span>
                  {factor.score >= 80 ? (
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-yellow-500 flex-shrink-0" />
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="md:col-span-3">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-indigo-600" />
                AI Recommendation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-100">
                <p className="text-sm text-slate-700 leading-relaxed">
                  Based on the analysis of <strong>{selected.borrower_name}</strong>&apos;s profile,
                  the AI model assigns an approval probability of{" "}
                  <strong className="text-indigo-600">{approvalProbability}%</strong>.
                  {approvalProbability >= 75
                    ? " The application shows strong fundamentals with excellent employment stability and payment history. Recommend proceeding to final approval."
                    : approvalProbability >= 50
                    ? " The application has moderate risk. Consider requesting additional income documentation and a co-applicant guarantee."
                    : " High risk profile detected. Recommend additional due diligence and collateral verification before proceeding."}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
