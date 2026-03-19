"use client";

import { useState, useEffect } from "react";

export interface AuthUser {
  email: string;
  role: string;
  plan: string;
  name: string;
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("mf_token");
    const email = localStorage.getItem("mf_email");
    const role = localStorage.getItem("mf_role") || "user";
    const plan = localStorage.getItem("mf_plan") || "free";

    if (token && email) {
      setUser({ email, role, plan, name: email.split("@")[0] });
    }
    setLoading(false);
  }, []);

  const logout = () => {
    localStorage.removeItem("mf_token");
    localStorage.removeItem("mf_email");
    localStorage.removeItem("mf_role");
    localStorage.removeItem("mf_plan");
    setUser(null);
    window.location.href = "/login";
  };

  return { user, loading, logout };
}
