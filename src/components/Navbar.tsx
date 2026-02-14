"use client";

import Link from "next/link";
import { useState } from "react";

const tools = [
    { href: "/calculators/ctc-to-inhand", label: "CTC to In-Hand" },
    { href: "/calculators/income-tax", label: "Income Tax" },
    { href: "/calculators/hra-exemption", label: "HRA" },
    { href: "/calculators/gratuity", label: "Gratuity" },
    { href: "/calculators/emi", label: "EMI" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <Link href="/" className="nav-logo">
                    <span className="nav-logo-icon">📈</span>
                    <span>ReadyTo<strong style={{ color: 'var(--primary)' }}>Invest</strong></span>
                </Link>

                <button
                    className="mobile-menu-btn"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                >
                    {open ? "✕" : "☰"}
                </button>

                <ul className={`nav-links ${open ? "open" : ""}`}>
                    {tools.map((t) => (
                        <li key={t.href}>
                            <Link href={t.href} onClick={() => setOpen(false)}>
                                {t.label}
                            </Link>
                        </li>
                    ))}
                    <li>
                        <Link
                            href="/ai/explain-my-salary"
                            className="nav-cta"
                            onClick={() => setOpen(false)}
                        >
                            ✨ AI Explain
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
