"use client";

import { useState, useMemo } from "react";
import { calculateCTCToInHand, formatNum, getStatesList } from "@/lib/calculations";
import type { Metadata } from "next";

export default function CTCToInHandPage() {
    const [ctc, setCTC] = useState<string>("1200000");
    const [basicPercent, setBasicPercent] = useState<string>("40");
    const [hraPercent, setHraPercent] = useState<string>("50");
    const [state, setState] = useState<string>("karnataka");
    const [includeGratuity, setIncludeGratuity] = useState(true);

    const states = getStatesList();

    const result = useMemo(() => {
        const c = parseFloat(ctc) || 0;
        const b = parseFloat(basicPercent) || 40;
        const h = parseFloat(hraPercent) || 50;
        if (c <= 0) return null;
        return calculateCTCToInHand(c, b, h, state, includeGratuity);
    }, [ctc, basicPercent, hraPercent, state, includeGratuity]);

    return (
        <div className="calc-page">
            <div className="calc-header">
                <h1>💰 CTC to In-Hand Salary Calculator</h1>
                <p>
                    Enter your annual CTC to see your exact monthly take-home salary with
                    full deduction breakdown. Updated for FY 2025-26.
                </p>
            </div>

            <div className="calc-body">
                {/* ── Input Form ── */}
                <div className="form-card animate-in">
                    <h2>📝 Enter Details</h2>

                    <div className="form-group">
                        <label>Annual CTC (₹)</label>
                        <input
                            type="number"
                            value={ctc}
                            onChange={(e) => setCTC(e.target.value)}
                            placeholder="e.g. 1200000"
                            min="0"
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Basic Salary (%)</label>
                            <input
                                type="number"
                                value={basicPercent}
                                onChange={(e) => setBasicPercent(e.target.value)}
                                placeholder="40"
                                min="0"
                                max="100"
                            />
                        </div>
                        <div className="form-group">
                            <label>HRA (% of Basic)</label>
                            <input
                                type="number"
                                value={hraPercent}
                                onChange={(e) => setHraPercent(e.target.value)}
                                placeholder="50"
                                min="0"
                                max="100"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>State</label>
                        <select value={state} onChange={(e) => setState(e.target.value)}>
                            {states.map((s) => (
                                <option key={s.value} value={s.value}>
                                    {s.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                            <input
                                type="checkbox"
                                checked={includeGratuity}
                                onChange={(e) => setIncludeGratuity(e.target.checked)}
                                style={{ width: 18, height: 18, accentColor: 'var(--primary)' }}
                            />
                            <span>Include Gratuity in CTC</span>
                        </label>
                    </div>
                </div>

                {/* ── Results ── */}
                <div className="result-card animate-in" style={{ animationDelay: '0.1s' }}>
                    <h2>📊 Salary Breakdown</h2>

                    {result ? (
                        <>
                            <div className="result-big">
                                <div className="label">Monthly In-Hand Salary</div>
                                <div className="value">₹{formatNum(result.monthlyInHand)}</div>
                                <div className="sub">per month (₹{formatNum(result.inHandSalary)}/year)</div>
                            </div>

                            <div className="result-row">
                                <span className="label">Annual CTC</span>
                                <span className="value">₹{formatNum(result.ctc)}</span>
                            </div>

                            <div style={{
                                padding: '8px 0',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                color: 'var(--text-muted)',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px',
                                marginTop: 8
                            }}>
                                Earnings
                            </div>

                            <div className="result-row">
                                <span className="label">Basic Salary</span>
                                <span className="value green">₹{formatNum(result.basicSalary)}</span>
                            </div>
                            <div className="result-row">
                                <span className="label">HRA</span>
                                <span className="value green">₹{formatNum(result.hra)}</span>
                            </div>
                            <div className="result-row">
                                <span className="label">Special Allowance</span>
                                <span className="value green">₹{formatNum(result.specialAllowance)}</span>
                            </div>

                            <div style={{
                                padding: '8px 0',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                color: 'var(--text-muted)',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px',
                                marginTop: 8
                            }}>
                                Deductions
                            </div>

                            <div className="result-row">
                                <span className="label">Employee PF (12%)</span>
                                <span className="value red">-₹{formatNum(result.employeePF)}</span>
                            </div>
                            <div className="result-row">
                                <span className="label">Professional Tax</span>
                                <span className="value red">-₹{formatNum(result.professionalTax)}</span>
                            </div>

                            <div style={{
                                padding: '8px 0',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                                color: 'var(--text-muted)',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px',
                                marginTop: 8
                            }}>
                                Employer Contributions
                            </div>

                            <div className="result-row">
                                <span className="label">Employer PF</span>
                                <span className="value amber">₹{formatNum(result.employerPF)}</span>
                            </div>
                            {includeGratuity && (
                                <div className="result-row">
                                    <span className="label">Gratuity</span>
                                    <span className="value amber">₹{formatNum(result.gratuity)}</span>
                                </div>
                            )}

                            <div className="result-row highlight">
                                <span className="label">Annual In-Hand</span>
                                <span className="value">₹{formatNum(result.inHandSalary)}</span>
                            </div>
                        </>
                    ) : (
                        <div style={{
                            textAlign: 'center',
                            padding: '48px 0',
                            color: 'var(--text-muted)',
                            fontSize: '0.9rem'
                        }}>
                            Enter your CTC to see the breakdown
                        </div>
                    )}
                </div>
            </div>

            {/* ── SEO Content ── */}
            <section className="section">
                <div style={{ maxWidth: 700, margin: '0 auto' }}>
                    <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 16 }}>
                        How CTC to In-Hand Salary is Calculated
                    </h2>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.8 }}>
                        <p style={{ marginBottom: 12 }}>
                            Your <strong>Cost to Company (CTC)</strong> includes everything your
                            employer spends on you — basic salary, HRA, special allowances,
                            employer PF contribution, gratuity, and insurance. Your{" "}
                            <strong>in-hand salary</strong> is what you actually receive after
                            deductions.
                        </p>
                        <p style={{ marginBottom: 12 }}>
                            <strong>In-Hand = Gross Salary - Employee PF - Professional Tax</strong>.
                            Gross salary is your CTC minus employer-side costs (employer PF +
                            gratuity).
                        </p>
                        <p>
                            Professional tax varies by state — states like Tamil Nadu and Delhi
                            don&apos;t charge it, while Maharashtra and Karnataka charge ₹2,400-₹2,500
                            per year.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
