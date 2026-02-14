import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "CTC to In-Hand Salary Calculator India — FY 2025-26",
    description:
        "Free CTC to In-Hand Salary Calculator for India. Enter your CTC and see exact monthly take-home salary with PF, professional tax, HRA, gratuity breakdown. Updated for FY 2025-26.",
    keywords: ["ctc to in hand salary calculator", "ctc calculator india", "take home salary calculator", "salary breakup calculator"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
