"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { StatusBadge } from "@/components/admin/Badges";
import { formatDate } from "@/lib/format";

export default function LeadsTableClient({ leads }: { leads: any[] }) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  // "Select All" चेकबॉक्स के लिए
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(leads.map((l) => l._id));
    } else {
      setSelectedIds([]);
    }
  };

  // सिंगल रो चेकबॉक्स के लिए
  const handleSelectOne = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((selectedId) => selectedId !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  // डिलीट हैंडलर
  const handleDeleteSelected = async () => {
    if (!confirm(`Are you sure you want to delete ${selectedIds.length} leads?`)) return;
    setIsDeleting(true);
    try {
      const res = await fetch("/api/leads/bulk", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selectedIds }),
      });
      if (res.ok) {
        setSelectedIds([]);
        router.refresh(); // डिलीट होने के बाद टेबल रिफ्रेश करने के लिए
      } else {
        alert("Failed to delete leads");
      }
    } catch (error) {
      console.error("Error deleting leads", error);
    } finally {
      setIsDeleting(false);
    }
  };

  // एक्सपोर्ट हैंडलर
  const handleExportSelected = () => {
    const params = new URLSearchParams();
    params.set("ids", selectedIds.join(","));
    window.location.href = `/api/leads/export?${params.toString()}`;
  };

  return (
    <div className="space-y-4">
      {/* ── बल्क एक्शन टूलबार (जब लीड्स सिलेक्टेड हों तब दिखेगा) ── */}
      {selectedIds.length > 0 && (
        <div className="flex items-center gap-4 rounded-xl border border-secondary/20 bg-secondary/10 p-3 transition-all">
          <span className="text-sm font-medium text-primary">
            {selectedIds.length} lead(s) selected
          </span>
          <button
            onClick={handleExportSelected}
            className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary/90"
          >
            Export Selected
          </button>
          <button
            onClick={handleDeleteSelected}
            disabled={isDeleting}
            className="rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50"
          >
            {isDeleting ? "Deleting..." : "Delete Selected"}
          </button>
        </div>
      )}

      {/* ── टेबल ── */}
      <div className="overflow-x-auto rounded-2xl border border-primary/5 bg-white shadow-card">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead>
            <tr className="border-b border-primary/5 text-primary/50">
              <th className="px-5 py-3 font-medium">
                <input
                  type="checkbox"
                  className="rounded border-primary/30 accent-secondary cursor-pointer"
                  checked={selectedIds.length === leads.length && leads.length > 0}
                  onChange={handleSelectAll}
                />
              </th>
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Product</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Loan Amount</th>
              <th className="px-5 py-3 font-medium">Date</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr
                key={lead._id}
                className="border-b border-primary/5 last:border-0 hover:bg-secondary/5"
              >
                <td className="px-5 py-4">
                  <input
                    type="checkbox"
                    className="rounded border-primary/30 accent-secondary cursor-pointer"
                    checked={selectedIds.includes(lead._id)}
                    onChange={() => handleSelectOne(lead._id)}
                  />
                </td>
                <td className="px-5 py-4">
                  <Link
                    href={`/admin/leads/${lead._id}`}
                    className="font-medium text-primary hover:text-secondary"
                  >
                    {lead.fullName}
                  </Link>
                  <p className="text-xs text-primary/40">{lead.mobile}</p>
                </td>
                <td className="px-5 py-4 text-primary/70">{lead.productType}</td>
                <td className="px-5 py-4">
                  <StatusBadge status={lead.status} />
                </td>
                <td className="px-5 py-4 text-primary/70">
                  {lead.loanAmount ? `₹${lead.loanAmount.toLocaleString("en-IN")}` : "—"}
                </td>
                <td className="px-5 py-4 text-primary/50">{formatDate(lead.createdAt)}</td>
              </tr>
            ))}
            {leads.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-primary/40">
                  No leads match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}