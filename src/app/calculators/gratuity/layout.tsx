import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Gratuity Calculator India — Check Eligibility & Amount",
    description:
        "Free Gratuity Calculator for India. Calculate gratuity based on last drawn salary, years of service, and DA. Check eligibility (5 year rule). Tax-free limit ₹25 Lakh.",
    keywords: ["gratuity calculator", "gratuity calculator india", "gratuity calculation formula", "gratuity eligibility"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
