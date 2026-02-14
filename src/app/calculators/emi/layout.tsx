import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "EMI Calculator — Home Loan, Car Loan, Personal Loan",
    description:
        "Free EMI Calculator for India. Calculate monthly EMI for home loan, car loan, or personal loan. See total interest, amortization schedule, and principal breakdown.",
    keywords: ["emi calculator", "home loan emi calculator", "car loan emi calculator", "personal loan emi calculator"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
