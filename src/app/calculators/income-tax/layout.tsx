import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Income Tax Calculator FY 2025-26 — Old vs New Regime",
    description:
        "Free Income Tax Calculator for India FY 2025-26. Compare old regime vs new regime, see slab-wise breakdown, rebate u/s 87A, surcharge, cess. Find which regime saves you more.",
    keywords: ["income tax calculator", "new tax regime vs old", "tax calculator india 2026", "income tax slab 2025-26"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
