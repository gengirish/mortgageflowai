"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Zap, Check } from "lucide-react";
import { toast } from "sonner";

const PRICING = [
  {
    name: "Solo Broker",
    price: "$199",
    period: "/mo",
    plan: "starter",
    features: ["Up to 10 applications/mo", "Pipeline & Applications", "Document Tracker", "Email support"],
    highlight: false,
  },
  {
    name: "Team",
    price: "$399",
    period: "/mo",
    plan: "growth",
    features: ["Up to 50 applications/mo", "All Starter features", "AI Risk Analyzer", "Priority support"],
    highlight: true,
  },
  {
    name: "Brokerage",
    price: "$699",
    period: "/mo",
    plan: "enterprise",
    features: ["Unlimited applications", "All Team features", "Advanced Reports", "Dedicated account manager"],
    highlight: false,
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    await new Promise((r) => setTimeout(r, 800));

    if (email === "demo@mortgageflow.ai" && password === "demo123") {
      localStorage.setItem("mf_token", "demo-token-xyz");
      localStorage.setItem("mf_email", email);
      localStorage.setItem("mf_role", "admin");
      localStorage.setItem("mf_plan", "growth");
      toast.success("Welcome back! Redirecting...");
      setTimeout(() => router.push("/dashboard"), 500);
    } else {
      toast.error("Invalid credentials. Try demo@mortgageflow.ai / demo123");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center gap-2">
          <div className="rounded-lg bg-indigo-600 p-1.5">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-slate-900">MortgageFlowAI</span>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Login form */}
          <div>
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-slate-900 mb-2">
                From 18 Days to 5.
              </h1>
              <p className="text-slate-500 text-lg">
                AI-Powered Mortgage Processing for modern brokerages.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
              <h2 className="text-xl font-semibold text-slate-900 mb-6">Sign in to your account</h2>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Email address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="demo@mortgageflow.ai"
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="demo123"
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-indigo-600 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-60 mt-2"
                >
                  {loading ? "Signing in..." : "Sign in"}
                </button>
              </form>
              <div className="mt-4 p-3 bg-indigo-50 rounded-lg border border-indigo-100">
                <p className="text-xs text-indigo-700 font-medium">Demo credentials:</p>
                <p className="text-xs text-indigo-600 mt-0.5">demo@mortgageflow.ai / demo123</p>
              </div>
            </div>
          </div>

          {/* Right: Pricing */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-6">Choose your plan</h2>
            <div className="space-y-4">
              {PRICING.map((tier) => (
                <div
                  key={tier.plan}
                  className={`rounded-xl border p-5 transition-shadow ${
                    tier.highlight
                      ? "border-indigo-600 bg-indigo-50 shadow-sm"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  {tier.highlight && (
                    <span className="inline-block text-xs font-semibold bg-indigo-600 text-white px-2.5 py-0.5 rounded-full mb-2">
                      Most Popular
                    </span>
                  )}
                  <div className="flex items-baseline justify-between mb-3">
                    <h3 className="font-semibold text-slate-900">{tier.name}</h3>
                    <div>
                      <span className="text-2xl font-bold text-slate-900">{tier.price}</span>
                      <span className="text-slate-500 text-sm">{tier.period}</span>
                    </div>
                  </div>
                  <ul className="space-y-1.5">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-slate-600">
                        <Check className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
