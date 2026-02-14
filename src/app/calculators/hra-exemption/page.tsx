"use client";

import { useState, useMemo } from "react";
import { calculateHRAExemption, formatNum } from "@/lib/calculations";

export default function HRAExemptionPage() {
    const [basicSalary, setBasicSalary] = useState<string>("480000");
    const [hraReceived, setHraReceived] = useState<string>("240000");
    const [rentPaid, setRentPaid] = useState<string>("180000");
    const [isMetro, setIsMetro] = useState(true);

    const result = useMemo(() => {
        const b = parseFloat(basicSalary) || 0;
        const h = parseFloat(hraReceived) || 0;
        const r = parseFloat(rentPaid) || 0;
        if (b <= 0) return null;
        return calculateHRAExemption(b, h, r, isMetro);
    }, [basicSalary, hraReceived, rentPaid, isMetro]);

    return (
        <div className="calc-page">
            <div className="calc-header">
                <h1>🏠 HRA Exemption Calculator</h1>
                <p>
                    Find out how much House Rent Allowance you can claim as tax-exempt
                    based on your salary, rent, and city.
                </p>
            </div>

            <div className="calc-body">
                <div className="form-card animate-in">
                    <h2>📝 Enter Details</h2>

                    <div className="form-group">
                        <label>Annual Basic Salary (₹)</label>
                        <input
                            type="number"
                            value={basicSalary}
                            onChange={(e) => setBasicSalary(e.target.value)}
                            placeholder="e.g. 480000"
                        />
                    </div>

                    <div className="form-group">
                        <label>Annual HRA Received (₹)</label>
                        <input
                            type="number"
                            value={hraReceived}
                            onChange={(e) => setHraReceived(e.target.value)}
                            placeholder="e.g. 240000"
                        />
                    </div>

                    <div className="form-group">
                        <label>Annual Rent Paid (₹)</label>
                        <input
                            type="number"
                            value={rentPaid}
                            onChange={(e) => setRentPaid(e.target.value)}
                            placeholder="e.g. 180000"
                        />
                    </div>

                    <div className="form-toggle">
                        <button
                            className={isMetro ? "active" : ""}
                            onClick={() => setIsMetro(true)}
                        >
                            🏙️ Metro City
                        </button>
                        <button
                            className={!isMetro ? "active" : ""}
                            onClick={() => setIsMetro(false)}
                        >
                            🏘️ Non-Metro City
                        </button>
                    </div>

                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                        Metro cities: Mumbai, Delhi, Kolkata, Chennai, Bangalore, Hyderabad.
                        Metro = 50% of basic. Non-metro = 40%.
                    </div>
                </div>

                <div className="result-card animate-in" style={{ animationDelay: '0.1s' }}>
                    <h2>📊 HRA Exemption</h2>

                    {result ? (
                        <>
                            <div className="result-big">
                                <div className="label">HRA Exempt (Tax-Free)</div>
                                <div className="value">₹{formatNum(result.exemptedAmount)}</div>
                                <div className="sub">per year</div>
                            </div>

                            <div style={{
                                fontSize: '0.78rem', fontWeight: 600,
                                color: 'var(--text-muted)', textTransform: 'uppercase' as const,
                                letterSpacing: '0.5px', marginBottom: 12
                            }}>
                                HRA Exemption = Minimum of:
                            </div>

                            <div className="result-row">
                                <span className="label">① Actual HRA received</span>
                                <span className="value">₹{formatNum(result.actualHRA)}</span>
                            </div>
                            <div className="result-row">
                                <span className="label">② Rent − 10% of Basic</span>
                                <span className="value">₹{formatNum(result.rentMinus10)}</span>
                            </div>
                            <div className="result-row">
                                <span className="label">③ {isMetro ? '50%' : '40%'} of Basic Salary</span>
                                <span className="value">₹{formatNum(result.percentOfBasic)}</span>
                            </div>

                            <div className="result-row highlight">
                                <span className="label">Exempt Amount (Lowest)</span>
                                <span className="value">₹{formatNum(result.exemptedAmount)}</span>
                            </div>

                            <div className="result-row">
                                <span className="label">Taxable HRA</span>
                                <span className="value red">₹{formatNum(result.taxableHRA)}</span>
                            </div>

                            <div className="ai-card" style={{ marginTop: 16 }}>
                                <h3>💡 Tip</h3>
                                <p>
                                    {result.taxableHRA > 0
                                        ? `₹${formatNum(result.taxableHRA)} of your HRA is taxable. Consider increasing rent receipts or switching to the New Tax Regime where HRA exemption is not available but overall rates are lower.`
                                        : "Your entire HRA is tax-exempt! This means your rent expenditure is well-optimized for tax savings under the Old Regime."
                                    }
                                </p>
                            </div>
                        </>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            Enter your details to calculate HRA exemption
                        </div>
                    )}
                </div>
            </div>

            <section className="section">
                <div style={{ maxWidth: 700, margin: '0 auto' }}>
                    <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 16 }}>
                        How HRA Exemption Works
                    </h2>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.8 }}>
                        <p style={{ marginBottom: 12 }}>
                            Under Section 10(13A) of the Income Tax Act, salaried employees who receive
                            HRA and pay rent can claim partial or full HRA as tax-exempt. The exemption
                            is the <strong>minimum</strong> of three amounts: actual HRA received, rent
                            paid minus 10% of basic salary, and 50% (metro) or 40% (non-metro) of basic.
                        </p>
                        <p>
                            <strong>Note:</strong> HRA exemption is available only under the Old Tax
                            Regime. If you opt for the New Regime (default from FY 2023-24), you cannot
                            claim HRA exemption.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
