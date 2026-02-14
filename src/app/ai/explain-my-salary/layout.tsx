import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Explain My Salary — AI Powered Salary Breakdown",
    description:
        "Enter your CTC and get an AI-powered explanation of every deduction, tax regime comparison, and monthly budget suggestion. Plain English. No jargon.",
    keywords: ["explain my salary", "salary breakdown explained", "ai salary calculator", "understand salary slip"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
