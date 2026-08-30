"use client";

import { ApplyDraft } from "@/lib/applyFormStorage";
import { ProductType } from "@/lib/constants";

export default function StepEmploymentDetails({
  data,
  onChange,
  productType,
}: {
  data: ApplyDraft;
  onChange: (patch: Partial<ApplyDraft>) => void;
  productType: ProductType;
}) {
  const isBusinessLoan = productType === "Business Loan";
  const isLap = productType === "Loan Against Property";

  // टाइटल और डिस्क्रिप्शन डिसाइड करने के लिए
  const getTitle = () => {
    if (isBusinessLoan) return "Business Details";
    if (isLap) return "Property Details";
    return "Employment Details";
  };

  const getSubtitle = () => {
    if (isBusinessLoan) return "Tell us a little about your business.";
    if (isLap) return "Tell us about the property you want to pledge.";
    return "Tell us about your current employment.";
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-primary">{getTitle()}</h2>
      <p className="text-sm text-primary/50">{getSubtitle()}</p>

      {isLap ? (
        // ── Loan Against Property Fields ──
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <select
            value={data.propertyType || ""}
            onChange={(e) => onChange({ propertyType: e.target.value })}
            className="rounded-lg border border-primary/10 px-4 py-3 outline-none focus:border-secondary sm:col-span-2"
          >
            <option value="">Select Property Type</option>
            <option value="Residential">Residential Property</option>
            <option value="Commercial">Commercial Property</option>
            <option value="Rented">Rented Property</option>
          </select>

          <input
            type="text"
            placeholder="Property Location / City"
            value={data.propertyLocation || ""}
            onChange={(e) => onChange({ propertyLocation: e.target.value })}
            className="rounded-lg border border-primary/10 px-4 py-3 outline-none focus:border-secondary"
          />

          <input
            type="number"
            min={0}
            placeholder="Estimated Property Value (₹)"
            value={data.propertyValue || ""}
            onChange={(e) => onChange({ propertyValue: e.target.value })}
            className="rounded-lg border border-primary/10 px-4 py-3 outline-none focus:border-secondary"
          />
        </div>
      ) : isBusinessLoan ? (
        // ── Business Loan Fields ──
        <div className="grid grid-cols-1 gap-4">
          <input
            placeholder="Business / Company Name"
            value={data.companyName}
            onChange={(e) => onChange({ companyName: e.target.value })}
            className="rounded-lg border border-primary/10 px-4 py-3 outline-none focus:border-secondary"
          />
          <input
            type="number"
            min={0}
            placeholder="Annual Turnover (₹)"
            value={data.annualTurnover}
            onChange={(e) => onChange({ annualTurnover: e.target.value })}
            className="rounded-lg border border-primary/10 px-4 py-3 outline-none focus:border-secondary"
          />
        </div>
      ) : (
        // ── Standard Employment Fields ──
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <select
            value={data.employmentType}
            onChange={(e) => onChange({ employmentType: e.target.value })}
            className="rounded-lg border border-primary/10 px-4 py-3 outline-none focus:border-secondary sm:col-span-2"
          >
            <option value="">Select Employment Type</option>
            <option value="Salaried">Salaried</option>
            <option value="Self-Employed">Self-Employed</option>
            <option value="Business Owner">Business Owner</option>
          </select>
          <input
            type="number"
            min={0}
            placeholder="Monthly Salary (₹)"
            value={data.monthlyIncome}
            onChange={(e) => onChange({ monthlyIncome: e.target.value })}
            className="rounded-lg border border-primary/10 px-4 py-3 outline-none focus:border-secondary sm:col-span-2"
          />
        </div>
      )}
    </div>
  );
}