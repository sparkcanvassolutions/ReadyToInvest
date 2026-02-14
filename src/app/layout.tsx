import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "ReadyToInvest.in — Free Salary & Tax Calculator | CTC to In-Hand",
    template: "%s | ReadyToInvest.in",
  },
  description:
    "India's smartest free salary toolkit. Calculate CTC to in-hand salary, compare old vs new tax regime, HRA exemption, gratuity, EMI — with AI explanations. 100% free, no login.",
  keywords: [
    "salary calculator india",
    "ctc to in hand salary calculator",
    "income tax calculator 2026",
    "new tax regime vs old",
    "hra exemption calculator",
    "gratuity calculator",
    "emi calculator",
    "take home salary calculator",
  ],
  authors: [{ name: "ReadyToInvest.in" }],
  openGraph: {
    title: "ReadyToInvest.in — Free Salary & Tax Calculator",
    description:
      "Calculate CTC to in-hand, compare tax regimes, HRA, gratuity, EMI. AI-powered explanations. 100% free.",
    type: "website",
    locale: "en_IN",
    siteName: "ReadyToInvest.in",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
