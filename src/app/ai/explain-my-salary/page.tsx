"use client";

import { useState, useMemo } from "react";
import {
    calculateCTCToInHand,
    compareTaxRegimes,
    formatNum,
    getStatesList,
} from "@/lib/calculations";

export default function ExplainMySalaryPage() {
    const [ctc, setCTC] = useState<string>("");
    const [state, setState] = useState<string>("karnataka");
    const [regime, setRegime] = useState<'auto' | 'old' | 'new'>('auto');
    const [deductions80C, set80C] = useState<string>("150000");
    const [deductions80D, set80D] = useState<string>("25000");
    const [isCalculated, setIsCalculated] = useState(false);

    const states = getStatesList();

    const salary = useMemo(() => {
        const c = parseFloat(ctc) || 0;
        if (c <= 0) return null;
        return calculateCTCToInHand(c, 40, 50, state, true);
    }, [ctc, state]);

    const taxComparison = useMemo(() => {
        if (!salary) return null;
        return compareTaxRegimes(
            salary.grossSalary,
            parseFloat(deductions80C) || 0,
            parseFloat(deductions80D) || 0,
        );
    }, [salary, deductions80C, deductions80D]);

    const handleCalculate = () => {
        if (salary) setIsCalculated(true);
    };

    // Generate AI-like explanations
    const explanations = useMemo(() => {
        if (!salary || !taxComparison) return [];
        const lines: { emoji: string; title: string; text: string }[] = [];

        lines.push({
            emoji: "💰",
            title: "Your CTC Breakdown",
            text: `Your CTC of ₹${formatNum(salary.ctc)} is not what you take home. Your employer splits it into Basic (₹${formatNum(salary.basicSalary)}), HRA (₹${formatNum(salary.hra)}), Special Allowance (₹${formatNum(salary.specialAllowance)}), and contributes ₹${formatNum(salary.employerPF)} to your PF and ₹${formatNum(salary.gratuity)} to your Gratuity fund. These employer contributions are part of your CTC but you don't see them in your bank.`,
        });

        lines.push({
            emoji: "📉",
            title: "Why Your In-Hand is Lower",
            text: `From your gross salary of ₹${formatNum(salary.grossSalary)}, two mandatory deductions happen: Employee PF of ₹${formatNum(salary.employeePF)} (12% of basic — this goes to your retirement fund) and Professional Tax of ₹${formatNum(salary.professionalTax)}${salary.professionalTax === 0 ? " (your state doesn't charge PT!)" : ` (charged by ${states.find((s) => s.value === state)?.label || state})`}. Total deductions: ₹${formatNum(salary.totalDeductions)}.`,
        });

        lines.push({
            emoji: "🏦",
            title: "Your Take-Home Pay",
            text: `After all deductions, your annual in-hand salary is ₹${formatNum(salary.inHandSalary)}, which means you receive approximately ₹${formatNum(salary.monthlyInHand)} per month in your bank account. That's ${Math.round((salary.inHandSalary / salary.ctc) * 100)}% of your CTC.`,
        });

        lines.push({
            emoji: "📊",
            title: "Tax Regime Recommendation",
            text: taxComparison.reason + ` Under the Old Regime, your tax is ₹${formatNum(taxComparison.oldRegime.totalTax)} (${taxComparison.oldRegime.effectiveRate}% effective). Under the New Regime, it's ₹${formatNum(taxComparison.newRegime.totalTax)} (${taxComparison.newRegime.effectiveRate}% effective).`,
        });

        const monthlyTax = Math.round(
            (taxComparison.betterRegime === 'new'
                ? taxComparison.newRegime.totalTax
                : taxComparison.oldRegime.totalTax) / 12
        );
        const afterTaxMonthly = salary.monthlyInHand - monthlyTax;

        lines.push({
            emoji: "💡",
            title: "Net Monthly After Tax",
            text: `After income tax of ~₹${formatNum(monthlyTax)}/month (using the ${taxComparison.betterRegime === 'new' ? 'New' : 'Old'} Regime), your effective monthly income is approximately ₹${formatNum(Math.max(0, afterTaxMonthly))}. That's what you can actually budget with.`,
        });

        // Budget suggestion
        const budget = afterTaxMonthly > 0 ? afterTaxMonthly : salary.monthlyInHand;
        lines.push({
            emoji: "📋",
            title: "Suggested Monthly Budget (50/30/20 Rule)",
            text: `Needs (50%): ₹${formatNum(Math.round(budget * 0.5))} — rent, groceries, bills, transport. Wants (30%): ₹${formatNum(Math.round(budget * 0.3))} — dining out, entertainment, shopping. Savings (20%): ₹${formatNum(Math.round(budget * 0.2))} — SIP, FD, emergency fund. If you save ₹${formatNum(Math.round(budget * 0.2))}/month in a SIP at 12% returns, you'll have approximately ₹${formatNum(Math.round(budget * 0.2 * 12 * 10 * 1.5))} in 10 years.`,
        });

        return lines;
    }, [salary, taxComparison, state, states]);

    return (
        <div className="calc-page">
            <div className="calc-header">
                <h1>✨ Explain My Salary — AI Powered</h1>
                <p>
                    Enter your CTC and get a plain-English explanation of every deduction,
                    tax recommendation, and monthly budget suggestion.
                </p>
            </div>

            <div className="calc-body full-width">
                <div className="form-card animate-in">
                    <h2>📝 Enter Your CTC</h2>

                    <div className="form-group">
                        <label>Annual CTC (₹)</label>
                        <input
                            type="number"
                            value={ctc}
                            onChange={(e) => { setCTC(e.target.value); setIsCalculated(false); }}
                            placeholder="e.g. 1200000"
                            style={{ fontSize: '1.1rem', padding: '14px 16px' }}
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>State</label>
                            <select value={state} onChange={(e) => { setState(e.target.value); setIsCalculated(false); }}>
                                {states.map((s) => (
                                    <option key={s.value} value={s.value}>{s.label}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Section 80C Deductions (₹)</label>
                            <input
                                type="number"
                                value={deductions80C}
                                onChange={(e) => { set80C(e.target.value); setIsCalculated(false); }}
                                placeholder="Max ₹1,50,000"
                            />
                        </div>
                    </div>

                    <button
                        className="btn btn-primary"
                        style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}
                        onClick={handleCalculate}
                        disabled={!salary}
                    >
                        ✨ Explain My Salary
                    </button>
                </div>

                {/* AI Explanation Cards */}
                {isCalculated && explanations.length > 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 24 }}>
                        {explanations.map((exp, i) => (
                            <div
                                key={i}
                                className="ai-card animate-in"
                                style={{ animationDelay: `${i * 0.1}s` }}
                            >
                                <h3>{exp.emoji} {exp.title}</h3>
                                <p>{exp.text}</p>
                            </div>
                        ))}

                        {/* Summary Card */}
                        <div
                            className="result-card animate-in"
                            style={{ animationDelay: `${explanations.length * 0.1}s`, position: 'relative' }}
                        >
                            <h2>📊 Quick Summary</h2>
                            <div className="result-big">
                                <div className="label">Monthly In-Hand (Before Tax)</div>
                                <div className="value">₹{formatNum(salary!.monthlyInHand)}</div>
                            </div>
                            <div className="result-row">
                                <span className="label">Annual CTC</span>
                                <span className="value">₹{formatNum(salary!.ctc)}</span>
                            </div>
                            <div className="result-row">
                                <span className="label">Annual In-Hand</span>
                                <span className="value green">₹{formatNum(salary!.inHandSalary)}</span>
                            </div>
                            <div className="result-row">
                                <span className="label">Total Deductions</span>
                                <span className="value red">₹{formatNum(salary!.totalDeductions)}</span>
                            </div>
                            <div className="result-row">
                                <span className="label">Better Tax Regime</span>
                                <span className="value" style={{ color: 'var(--primary-light)' }}>
                                    {taxComparison!.betterRegime === 'new' ? '🆕 New Regime' : '📜 Old Regime'}
                                </span>
                            </div>
                            <div className="result-row">
                                <span className="label">Tax Savings (Better Regime)</span>
                                <span className="value green">₹{formatNum(taxComparison!.savings)}</span>
                            </div>
                            <div className="result-row highlight">
                                <span className="label">Monthly Tax (est.)</span>
                                <span className="value">
                                    ₹{formatNum(Math.round(
                                        (taxComparison!.betterRegime === 'new'
                                            ? taxComparison!.newRegime.totalTax
                                            : taxComparison!.oldRegime.totalTax) / 12
                                    ))}
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
