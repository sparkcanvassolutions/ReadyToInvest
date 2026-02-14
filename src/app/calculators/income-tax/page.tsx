"use client";

import { useState, useMemo } from "react";
import { compareTaxRegimes, formatNum } from "@/lib/calculations";

export default function IncomeTaxPage() {
    const [grossIncome, setGrossIncome] = useState<string>("1200000");
    const [deductions80C, setDeductions80C] = useState<string>("150000");
    const [deductions80D, setDeductions80D] = useState<string>("25000");
    const [section24b, setSection24b] = useState<string>("0");
    const [nps80CCD, setNps80CCD] = useState<string>("0");
    const [other, setOther] = useState<string>("0");

    const result = useMemo(() => {
        const income = parseFloat(grossIncome) || 0;
        if (income <= 0) return null;
        return compareTaxRegimes(
            income,
            parseFloat(deductions80C) || 0,
            parseFloat(deductions80D) || 0,
            parseFloat(section24b) || 0,
            parseFloat(nps80CCD) || 0,
            parseFloat(other) || 0
        );
    }, [grossIncome, deductions80C, deductions80D, section24b, nps80CCD, other]);

    return (
        <div className="calc-page">
            <div className="calc-header">
                <h1>📊 Income Tax Calculator — FY 2025-26</h1>
                <p>
                    Compare your tax under Old vs New regime. See which saves you more
                    money — with detailed slab breakdown.
                </p>
            </div>

            <div className="calc-body">
                {/* ── Input ── */}
                <div className="form-card animate-in">
                    <h2>📝 Income & Deductions</h2>

                    <div className="form-group">
                        <label>Gross Annual Income (₹)</label>
                        <input
                            type="number"
                            value={grossIncome}
                            onChange={(e) => setGrossIncome(e.target.value)}
                            placeholder="e.g. 1200000"
                        />
                    </div>

                    <div style={{
                        padding: '8px 0 16px',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        color: 'var(--text-muted)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                    }}>
                        Deductions (for Old Regime)
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Section 80C (₹)</label>
                            <input
                                type="number"
                                value={deductions80C}
                                onChange={(e) => setDeductions80C(e.target.value)}
                                placeholder="Max ₹1,50,000"
                            />
                        </div>
                        <div className="form-group">
                            <label>Section 80D — Health (₹)</label>
                            <input
                                type="number"
                                value={deductions80D}
                                onChange={(e) => setDeductions80D(e.target.value)}
                                placeholder="Max ₹50,000"
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Section 24b — Home Loan (₹)</label>
                            <input
                                type="number"
                                value={section24b}
                                onChange={(e) => setSection24b(e.target.value)}
                                placeholder="Max ₹2,00,000"
                            />
                        </div>
                        <div className="form-group">
                            <label>Section 80CCD — NPS (₹)</label>
                            <input
                                type="number"
                                value={nps80CCD}
                                onChange={(e) => setNps80CCD(e.target.value)}
                                placeholder="Max ₹50,000"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Other Deductions (₹)</label>
                        <input
                            type="number"
                            value={other}
                            onChange={(e) => setOther(e.target.value)}
                            placeholder="e.g. 80E, 80G"
                        />
                    </div>
                </div>

                {/* ── Results ── */}
                <div className="result-card animate-in" style={{ animationDelay: '0.1s' }}>
                    <h2>📊 Tax Comparison</h2>

                    {result ? (
                        <>
                            {/* Winner Badge */}
                            <div className="result-big">
                                <div className="label">
                                    {result.betterRegime === 'new' ? '🏆 New Regime Wins!' : '🏆 Old Regime Wins!'}
                                </div>
                                <div className="value">Save ₹{formatNum(result.savings)}</div>
                                <div className="sub">in annual tax</div>
                            </div>

                            {/* Side by Side */}
                            <div className="comparison-grid">
                                <div className={`comparison-item old`}>
                                    <div className="regime-label">Old Regime</div>
                                    <div className="regime-value">₹{formatNum(result.oldRegime.totalTax)}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>
                                        ({result.oldRegime.effectiveRate}% effective)
                                    </div>
                                </div>
                                <div className={`comparison-item new`}>
                                    <div className="regime-label">New Regime</div>
                                    <div className="regime-value">₹{formatNum(result.newRegime.totalTax)}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>
                                        ({result.newRegime.effectiveRate}% effective)
                                    </div>
                                </div>
                            </div>

                            {/* Better Regime Details */}
                            <div className="ai-card" style={{ marginTop: 20 }}>
                                <h3>💡 Recommendation</h3>
                                <p>{result.reason}</p>
                            </div>

                            {/* Slab Breakdown */}
                            <div style={{ marginTop: 24 }}>
                                <div style={{
                                    fontSize: '0.78rem',
                                    fontWeight: 600,
                                    color: 'var(--text-muted)',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.5px',
                                    marginBottom: 12
                                }}>
                                    {result.betterRegime === 'new' ? 'New' : 'Old'} Regime Breakdown
                                </div>
                                {(result.betterRegime === 'new' ? result.newRegime : result.oldRegime).slabBreakdown.map((s, i) => (
                                    <div className="result-row" key={i}>
                                        <span className="label" style={{ fontSize: '0.82rem' }}>{s.slab}</span>
                                        <span className="value" style={{ fontSize: '0.85rem' }}>₹{formatNum(s.tax)}</span>
                                    </div>
                                ))}

                                <div className="result-row">
                                    <span className="label">Rebate u/s 87A</span>
                                    <span className="value green">
                                        -₹{formatNum((result.betterRegime === 'new' ? result.newRegime : result.oldRegime).rebate)}
                                    </span>
                                </div>
                                <div className="result-row">
                                    <span className="label">Cess (4%)</span>
                                    <span className="value red">
                                        ₹{formatNum((result.betterRegime === 'new' ? result.newRegime : result.oldRegime).cess)}
                                    </span>
                                </div>
                                <div className="result-row highlight">
                                    <span className="label">Total Tax</span>
                                    <span className="value">
                                        ₹{formatNum((result.betterRegime === 'new' ? result.newRegime : result.oldRegime).totalTax)}
                                    </span>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div style={{
                            textAlign: 'center', padding: '48px 0',
                            color: 'var(--text-muted)', fontSize: '0.9rem'
                        }}>
                            Enter your income to compare tax regimes
                        </div>
                    )}
                </div>
            </div>

            {/* ── SEO Content ── */}
            <section className="section">
                <div style={{ maxWidth: 700, margin: '0 auto' }}>
                    <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 16 }}>
                        Old Tax Regime vs New Tax Regime — Which is Better?
                    </h2>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.8 }}>
                        <p style={{ marginBottom: 12 }}>
                            From FY 2023-24, the <strong>New Tax Regime</strong> is the default. It
                            offers lower tax rates and a higher standard deduction of ₹75,000, but
                            does not allow deductions like 80C, 80D, HRA, etc.
                        </p>
                        <p style={{ marginBottom: 12 }}>
                            The <strong>Old Tax Regime</strong> has higher slab rates but allows
                            deductions under Section 80C (₹1.5L), 80D (health insurance), 24b (home
                            loan interest ₹2L), NPS (₹50K extra), and HRA exemption.
                        </p>
                        <p>
                            <strong>Rule of thumb:</strong> If your total deductions exceed ₹3.75 lakh,
                            the Old Regime is likely better. Otherwise, go with the New Regime.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
