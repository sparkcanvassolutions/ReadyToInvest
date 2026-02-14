"use client";

import { useState, useMemo } from "react";
import { calculateEMI, formatNum } from "@/lib/calculations";

export default function EMIPage() {
    const [loanType, setLoanType] = useState<'home' | 'car' | 'personal'>('home');
    const [principal, setPrincipal] = useState<string>("5000000");
    const [rate, setRate] = useState<string>("8.5");
    const [tenure, setTenure] = useState<string>("20");
    const [tenureType, setTenureType] = useState<'years' | 'months'>('years');

    const result = useMemo(() => {
        const p = parseFloat(principal) || 0;
        const r = parseFloat(rate) || 0;
        const t = parseFloat(tenure) || 0;
        if (p <= 0 || t <= 0) return null;
        const months = tenureType === 'years' ? t * 12 : t;
        return calculateEMI(p, r, months);
    }, [principal, rate, tenure, tenureType]);

    const presets = {
        home: { principal: "5000000", rate: "8.5", tenure: "20", tenureType: 'years' as const },
        car: { principal: "800000", rate: "9.0", tenure: "5", tenureType: 'years' as const },
        personal: { principal: "300000", rate: "12.0", tenure: "3", tenureType: 'years' as const },
    };

    const handlePreset = (type: 'home' | 'car' | 'personal') => {
        setLoanType(type);
        const p = presets[type];
        setPrincipal(p.principal);
        setRate(p.rate);
        setTenure(p.tenure);
        setTenureType(p.tenureType);
    };

    const principalPct = result ? Math.round((parseFloat(principal) / result.totalPayment) * 100) : 0;
    const interestPct = result ? 100 - principalPct : 0;

    return (
        <div className="calc-page">
            <div className="calc-header">
                <h1>🏦 EMI Calculator</h1>
                <p>
                    Calculate monthly EMI for home loan, car loan, or personal loan.
                    See total interest and amortization breakdown.
                </p>
            </div>

            <div className="calc-body">
                <div className="form-card animate-in">
                    <h2>📝 Loan Details</h2>

                    <div className="form-toggle" style={{ marginBottom: 24 }}>
                        <button
                            className={loanType === 'home' ? "active" : ""}
                            onClick={() => handlePreset('home')}
                        >
                            🏠 Home Loan
                        </button>
                        <button
                            className={loanType === 'car' ? "active" : ""}
                            onClick={() => handlePreset('car')}
                        >
                            🚗 Car Loan
                        </button>
                        <button
                            className={loanType === 'personal' ? "active" : ""}
                            onClick={() => handlePreset('personal')}
                        >
                            💳 Personal
                        </button>
                    </div>

                    <div className="form-group">
                        <label>Loan Amount (₹)</label>
                        <input
                            type="number"
                            value={principal}
                            onChange={(e) => setPrincipal(e.target.value)}
                            placeholder="e.g. 5000000"
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Interest Rate (% p.a.)</label>
                            <input
                                type="number"
                                value={rate}
                                onChange={(e) => setRate(e.target.value)}
                                placeholder="e.g. 8.5"
                                step="0.1"
                            />
                        </div>
                        <div className="form-group">
                            <label>Tenure ({tenureType})</label>
                            <input
                                type="number"
                                value={tenure}
                                onChange={(e) => setTenure(e.target.value)}
                                placeholder="e.g. 20"
                            />
                        </div>
                    </div>

                    <div className="form-toggle">
                        <button
                            className={tenureType === 'years' ? "active" : ""}
                            onClick={() => setTenureType('years')}
                        >
                            Years
                        </button>
                        <button
                            className={tenureType === 'months' ? "active" : ""}
                            onClick={() => setTenureType('months')}
                        >
                            Months
                        </button>
                    </div>
                </div>

                <div className="result-card animate-in" style={{ animationDelay: '0.1s' }}>
                    <h2>📊 EMI Breakdown</h2>

                    {result ? (
                        <>
                            <div className="result-big">
                                <div className="label">Monthly EMI</div>
                                <div className="value">₹{formatNum(result.emi)}</div>
                                <div className="sub">per month</div>
                            </div>

                            {/* Visual breakdown bar */}
                            <div style={{ marginBottom: 20 }}>
                                <div style={{
                                    display: 'flex', height: 10, borderRadius: 10, overflow: 'hidden',
                                    background: 'var(--bg-input)'
                                }}>
                                    <div style={{
                                        width: `${principalPct}%`,
                                        background: 'var(--accent)',
                                        transition: 'width 0.5s'
                                    }} />
                                    <div style={{
                                        width: `${interestPct}%`,
                                        background: 'var(--danger)',
                                        transition: 'width 0.5s'
                                    }} />
                                </div>
                                <div style={{
                                    display: 'flex', justifyContent: 'space-between',
                                    fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 6
                                }}>
                                    <span>🟢 Principal ({principalPct}%)</span>
                                    <span>🔴 Interest ({interestPct}%)</span>
                                </div>
                            </div>

                            <div className="result-row">
                                <span className="label">Loan Amount</span>
                                <span className="value">₹{formatNum(parseFloat(principal))}</span>
                            </div>
                            <div className="result-row">
                                <span className="label">Total Interest</span>
                                <span className="value red">₹{formatNum(result.totalInterest)}</span>
                            </div>
                            <div className="result-row highlight">
                                <span className="label">Total Payment</span>
                                <span className="value">₹{formatNum(result.totalPayment)}</span>
                            </div>

                            {/* First year schedule */}
                            {result.schedule.length > 0 && (
                                <div style={{ marginTop: 24 }}>
                                    <div style={{
                                        fontSize: '0.78rem', fontWeight: 600,
                                        color: 'var(--text-muted)', textTransform: 'uppercase' as const,
                                        letterSpacing: '0.5px', marginBottom: 12
                                    }}>
                                        First 12 Months Schedule
                                    </div>
                                    <div style={{
                                        display: 'grid',
                                        gridTemplateColumns: '40px 1fr 1fr 1fr',
                                        gap: '4px 8px',
                                        fontSize: '0.75rem',
                                        fontFamily: "'JetBrains Mono', monospace"
                                    }}>
                                        <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>#</span>
                                        <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Principal</span>
                                        <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Interest</span>
                                        <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Balance</span>
                                        {result.schedule.slice(0, 12).map((row) => (
                                            <>
                                                <span key={`m${row.month}`} style={{ color: 'var(--text-muted)' }}>{row.month}</span>
                                                <span key={`p${row.month}`} style={{ color: 'var(--accent)' }}>₹{formatNum(row.principal)}</span>
                                                <span key={`i${row.month}`} style={{ color: 'var(--danger)' }}>₹{formatNum(row.interest)}</span>
                                                <span key={`b${row.month}`}>₹{formatNum(row.balance)}</span>
                                            </>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            Enter loan details to calculate EMI
                        </div>
                    )}
                </div>
            </div>

            <section className="section">
                <div style={{ maxWidth: 700, margin: '0 auto' }}>
                    <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 16 }}>
                        EMI Formula and How It Works
                    </h2>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.8 }}>
                        <p style={{ marginBottom: 12 }}>
                            <strong>EMI = P × r × (1+r)^n / ((1+r)^n − 1)</strong> where P is the
                            principal loan amount, r is the monthly interest rate, and n is the number
                            of monthly installments.
                        </p>
                        <p style={{ marginBottom: 12 }}>
                            For a <strong>home loan of ₹50 Lakh at 8.5% for 20 years</strong>, your
                            EMI is approximately ₹43,391. Over the full tenure, you pay about ₹54 Lakh
                            in interest — more than the actual loan! This is why shorter tenure or
                            prepayments significantly reduce total interest.
                        </p>
                        <p>
                            <strong>Tips:</strong> Even ₹5,000 extra payment per month can reduce your
                            home loan tenure by 3-5 years and save lakhs in interest.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
