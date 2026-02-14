"use client";

import { useState, useMemo } from "react";
import { calculateGratuity, formatNum } from "@/lib/calculations";

export default function GratuityPage() {
    const [basicSalary, setBasicSalary] = useState<string>("60000");
    const [da, setDA] = useState<string>("0");
    const [years, setYears] = useState<string>("8");

    const result = useMemo(() => {
        const b = parseFloat(basicSalary) || 0;
        const d = parseFloat(da) || 0;
        const y = parseFloat(years) || 0;
        if (b <= 0 || y <= 0) return null;
        return calculateGratuity(b, y, d);
    }, [basicSalary, da, years]);

    return (
        <div className="calc-page">
            <div className="calc-header">
                <h1>🏆 Gratuity Calculator</h1>
                <p>
                    Calculate your gratuity amount based on last drawn salary and years of
                    service. Know if you&apos;re eligible and how much you&apos;ll receive.
                </p>
            </div>

            <div className="calc-body">
                <div className="form-card animate-in">
                    <h2>📝 Enter Details</h2>

                    <div className="form-group">
                        <label>Last Drawn Monthly Basic Salary (₹)</label>
                        <input
                            type="number"
                            value={basicSalary}
                            onChange={(e) => setBasicSalary(e.target.value)}
                            placeholder="e.g. 60000"
                        />
                    </div>

                    <div className="form-group">
                        <label>Dearness Allowance — DA (₹/month, if any)</label>
                        <input
                            type="number"
                            value={da}
                            onChange={(e) => setDA(e.target.value)}
                            placeholder="e.g. 5000 (0 if none)"
                        />
                    </div>

                    <div className="form-group">
                        <label>Years of Service</label>
                        <input
                            type="number"
                            value={years}
                            onChange={(e) => setYears(e.target.value)}
                            placeholder="e.g. 8"
                            min="0"
                            step="0.5"
                        />
                    </div>
                </div>

                <div className="result-card animate-in" style={{ animationDelay: '0.1s' }}>
                    <h2>📊 Gratuity Amount</h2>

                    {result ? (
                        <>
                            <div className="result-big">
                                <div className="label">
                                    {result.eligible ? '✅ Eligible — Gratuity Amount' : '⚠️ Not Eligible Yet'}
                                </div>
                                <div className="value">₹{formatNum(result.amount)}</div>
                                <div className="sub">
                                    {result.eligible
                                        ? "Tax-free up to ₹25 Lakh"
                                        : `Need ${(5 - parseFloat(years))} more years (min 5 years required)`
                                    }
                                </div>
                            </div>

                            <div className="result-row">
                                <span className="label">Formula Used</span>
                                <span className="value" style={{ fontSize: '0.8rem', fontWeight: 500 }}>
                                    (Basic+DA) × 15 × Years ÷ 26
                                </span>
                            </div>

                            <div className="result-row">
                                <span className="label">Calculation</span>
                                <span className="value" style={{ fontSize: '0.8rem', fontWeight: 500 }}>
                                    {result.formula}
                                </span>
                            </div>

                            <div className="result-row">
                                <span className="label">Max Limit</span>
                                <span className="value amber">₹25,00,000</span>
                            </div>

                            <div className="result-row highlight">
                                <span className="label">Your Gratuity</span>
                                <span className="value">₹{formatNum(result.amount)}</span>
                            </div>

                            <div className="ai-card" style={{ marginTop: 16 }}>
                                <h3>💡 Did you know?</h3>
                                <p>
                                    {result.eligible
                                        ? "Gratuity up to ₹25 Lakh is completely tax-free under Section 10(10) of the Income Tax Act. If you've completed 5+ years, your employer is legally obligated to pay gratuity under the Payment of Gratuity Act, 1972."
                                        : "You need a minimum of 5 years of continuous service to be eligible for gratuity. However, some companies pay gratuity even before 5 years as a goodwill gesture — check your company policy."
                                    }
                                </p>
                            </div>
                        </>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            Enter your details to calculate gratuity
                        </div>
                    )}
                </div>
            </div>

            <section className="section">
                <div style={{ maxWidth: 700, margin: '0 auto' }}>
                    <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 16 }}>
                        How Gratuity is Calculated in India
                    </h2>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.8 }}>
                        <p style={{ marginBottom: 12 }}>
                            <strong>Gratuity = (Last Drawn Salary × 15 × Years of Service) ÷ 26</strong>.
                            Here, &quot;Last Drawn Salary&quot; includes Basic + Dearness Allowance.
                            The divisor 26 represents working days in a month.
                        </p>
                        <p style={{ marginBottom: 12 }}>
                            You&apos;re eligible after <strong>5 years of continuous service</strong>.
                            The maximum tax-free gratuity is <strong>₹25 Lakh</strong> (for employees
                            covered under the Payment of Gratuity Act).
                        </p>
                        <p>
                            If your service period includes 6+ months in the last year, it&apos;s
                            rounded up. For example, 4 years 7 months = 5 years for gratuity
                            calculation.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
