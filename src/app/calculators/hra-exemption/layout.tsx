import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "HRA Exemption Calculator — Save Tax on Rent",
    description:
        "Free HRA Exemption Calculator for India. Calculate your tax-exempt HRA based on Basic Salary, HRA received, rent paid, and metro/non-metro city. Old regime only.",
    keywords: ["hra exemption calculator", "hra calculator", "house rent allowance exemption", "hra tax benefit"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
