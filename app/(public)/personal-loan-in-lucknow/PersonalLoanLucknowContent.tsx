"use client";

import ProductPageTemplate from "@/components/site/ProductPageTemplate";
import FloatingBottomBanner from "@/components/site/FloatingBottomBanner";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const lucknowAreas = [
  "Gomti Nagar",
  "Hazratganj",
  "Aliganj",
  "Indira Nagar",
  "Alambagh",
  "Chinhat",
  "Jankipuram",
  "Rajajipuram",
  "Mahanagar",
  "Ashiyana",
  "Vikas Nagar",
  "Sharda Nagar",
];

export default function PersonalLoanLucknowContent() {
  return (
    <div className="relative min-h-screen overflow-hidden pt-20 pb-20 font-sans text-white">

      {/* Optional Top Glow Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/15 blur-[120px] rounded-full pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10"
      >
        <ProductPageTemplate
          title="Personal Loan in Lucknow"
          tagline="Fast, flexible personal loans for Lucknow residents — weddings, medical needs, travel, and more, with a local team that understands your city."
          applySlug="personal-loan"
          currentSlug="personal-loan-in-lucknow"
          eligibility={[
            { label: "Minimum Monthly Income", value: "₹25,000" },
            { label: "Minimum CIBIL Score", value: "620+" },
            { label: "Work Experience", value: "1 year+" },
          ]}
          features={[
            "Local Lucknow team — visit our Sharda Nagar office or apply online",
            "Access to 25+ banking and NBFC partners for the best rate",
            "Minimal documentation with fast digital processing",
            "Free CIBIL check before you apply",
          ]}
          faqs={[
            {
              question: "How can I get a personal loan in Lucknow quickly?",
              answer:
                "Apply online through SureFund with your monthly income and basic KYC documents, or visit our office in Sharda Nagar, Lucknow. We match you with the best offer from our 25+ bank and NBFC partners, and most applications are approved within 24-48 hours.",
            },
            {
              question: "Which banks offer personal loans in Lucknow through SureFund?",
              answer:
                "We work with 25+ banking and NBFC partners including HDFC Bank, ICICI Bank, Axis Bank, SBI, and Bajaj Finserv — all serving customers across Lucknow and nearby areas like Kanpur and Varanasi.",
            },
            {
              question: "What is the minimum salary required for a personal loan in Lucknow?",
              answer:
                "You need a minimum monthly income of ₹25,000 to qualify. Higher income can help you access larger loan amounts and better interest rates from our Lucknow-based lending partners.",
            },
            {
              question: "Does SureFund have a physical office in Lucknow?",
              answer:
                "Yes, our office is located at 2/26, 2nd Floor, Ruchi Khand 1, Sharda Nagar, Lucknow, Uttar Pradesh 226012. You're welcome to visit us in person or apply online.",
            },
            {
              question: "Which areas of Lucknow does SureFund serve?",
              answer:
                "We serve customers across all major areas of Lucknow including Gomti Nagar, Hazratganj, Aliganj, Indira Nagar, Alambagh, and more — the entire process can be completed online regardless of which part of the city you're in.",
            },
          ]}
        />

        {/* ── Areas We Serve in Lucknow ── */}
        <section className="py-20 max-w-5xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Personal Loan Services Across Lucknow
            </h2>
            <p className="text-gray-300">
              Wherever you are in Lucknow, our team and digital process make applying for a personal loan simple.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {lucknowAreas.map((area) => (
              <span
                key={area}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl px-5 py-2.5 text-sm text-gray-200"
              >
                <MapPin size={14} className="text-secondary" />
                {area}
              </span>
            ))}
          </div>
        </section>

        {/* ── Why Choose SureFund in Lucknow ── */}
        <section className="py-20 max-w-5xl mx-auto px-6">
          <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-center">
              Why Lucknow Trusts SureFund
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-300 text-sm leading-relaxed">
              <p>
                As a Lucknow-based financial services company, SureFund understands the local
                market and works directly with banks and NBFCs that have a strong presence in
                Uttar Pradesh. Our office in Sharda Nagar means you can get in-person guidance
                whenever you need it, not just a call center.
              </p>
              <p>
                We&apos;ve helped thousands of customers across Lucknow, Kanpur, Varanasi, and
                Agra secure personal loans for weddings, medical emergencies, home renovation,
                and travel — with transparent terms and no hidden charges.
              </p>
            </div>
          </div>
        </section>

        {/* ── Documents Required Table Section ── */}
        <section className="py-20 max-w-5xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Documents Required for a Personal Loan in Lucknow
            </h2>
            <p className="text-gray-300">
              Keep these basic documents ready for a smooth, paperless, and lightning-fast approval experience.
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/10 text-white border-b border-white/10">
                  <th className="p-5 font-semibold">Category</th>
                  <th className="p-5 font-semibold">Salaried Individuals</th>
                  <th className="p-5 font-semibold">Self-Employed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm text-gray-300">
                <tr>
                  <td className="p-5 font-medium text-white">Identity & Address Proof</td>
                  <td className="p-5">Aadhaar Card, PAN Card, Voter ID / Passport</td>
                  <td className="p-5">Aadhaar Card, PAN Card, Business Proof</td>
                </tr>
                <tr>
                  <td className="p-5 font-medium text-white">Income Proof</td>
                  <td className="p-5">Last 3 Months Salary Slips</td>
                  <td className="p-5">Last 2 Years ITR & P&L Statements</td>
                </tr>
                <tr>
                  <td className="p-5 font-medium text-white">Bank Statements</td>
                  <td className="p-5">Last 3 to 6 Months Salary Account Statement</td>
                  <td className="p-5">Last 6 Months Current Bank Account Statement</td>
                </tr>
                <tr>
                  <td className="p-5 font-medium text-white">Employment / Business Proof</td>
                  <td className="p-5">Company ID Card & Employment Certificate</td>
                  <td className="p-5">GST Registration, Trade License or Udyam Registration</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

      </motion.div>

      {/* Floating Bottom Sticky Banner */}
      <FloatingBottomBanner />

    </div>
  );
}