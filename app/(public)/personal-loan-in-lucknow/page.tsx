import type { Metadata } from "next";
import PersonalLoanLucknowContent from "./PersonalLoanLucknowContent";

export const metadata: Metadata = {
  title: "Personal Loan in Lucknow | Instant Approval",
  description:
    "Get a personal loan in Lucknow starting at ₹25,000 monthly income, 620+ CIBIL score. Local office in Sharda Nagar, 25+ bank partners, free CIBIL check. Apply with SureFund today.",
  alternates: {
    canonical: "/personal-loan-in-lucknow",
  },
};

export default function PersonalLoanLucknowPage() {
  return <PersonalLoanLucknowContent />;
}