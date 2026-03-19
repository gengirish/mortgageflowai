const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://intelliforge-mortgageflowai-api.fly.dev";

export interface Application {
  id: number;
  borrower_name: string;
  loan_type: string;
  loan_amount: number;
  property_address: string;
  status: string;
  days_in_pipeline: number;
  assigned_to: string;
  notes: string | null;
  created_at: string;
  updated_at: string | null;
}

export const mockApplications: Application[] = [
  { id: 1, borrower_name: "Rahul Sharma", loan_amount: 5000000, loan_type: "home_purchase", status: "underwriting", days_in_pipeline: 8, assigned_to: "Sarah Chen", notes: null, property_address: "142 Maple Ave, Mumbai", created_at: "2026-03-15", updated_at: null },
  { id: 2, borrower_name: "Priya Mehta", loan_amount: 3500000, loan_type: "refinance", status: "processing", days_in_pipeline: 5, assigned_to: "Mike Torres", notes: null, property_address: "88 Oak Street, Pune", created_at: "2026-03-16", updated_at: null },
  { id: 3, borrower_name: "Arjun Patel", loan_amount: 7500000, loan_type: "home_purchase", status: "approved", days_in_pipeline: 12, assigned_to: "Sarah Chen", notes: null, property_address: "500 Pine Rd, Bangalore", created_at: "2026-03-10", updated_at: null },
  { id: 4, borrower_name: "Sneha Iyer", loan_amount: 2800000, loan_type: "home_equity", status: "intake", days_in_pipeline: 1, assigned_to: "Tom Wilson", notes: null, property_address: "23 Birch Lane, Chennai", created_at: "2026-03-18", updated_at: null },
  { id: 5, borrower_name: "Vikram Singh", loan_amount: 9200000, loan_type: "jumbo", status: "closed", days_in_pipeline: 22, assigned_to: "Mike Torres", notes: null, property_address: "77 Cedar Blvd, Delhi", created_at: "2026-03-05", updated_at: null },
];

export async function fetchApplications(): Promise<Application[]> {
  try {
    const res = await fetch(`${API_BASE}/api/applications`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error("API error");
    return res.json();
  } catch {
    return mockApplications;
  }
}
