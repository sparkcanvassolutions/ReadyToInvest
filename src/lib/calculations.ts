/* eslint-disable @typescript-eslint/no-explicit-any */
import taxRules from './taxRules.json';

// ──────────── Types ────────────
interface TaxSlab {
  min: number;
  max: number | null;
  rate: number;
}

interface SurchargeSlab {
  min: number;
  max: number | null;
  rate: number;
}

export interface SalaryBreakdown {
  ctc: number;
  basicSalary: number;
  hra: number;
  specialAllowance: number;
  employerPF: number;
  employeePF: number;
  professionalTax: number;
  grossSalary: number;
  totalDeductions: number;
  inHandSalary: number;
  monthlyInHand: number;
  gratuity: number;
}

export interface TaxResult {
  taxableIncome: number;
  taxBeforeCess: number;
  surcharge: number;
  cess: number;
  totalTax: number;
  rebate: number;
  effectiveRate: number;
  slabBreakdown: { slab: string; tax: number }[];
}

export interface TaxComparison {
  oldRegime: TaxResult;
  newRegime: TaxResult;
  savings: number;
  betterRegime: 'old' | 'new';
  reason: string;
}

export interface HRAExemption {
  actualHRA: number;
  rentMinus10: number;
  percentOfBasic: number;
  exemptedAmount: number;
  taxableHRA: number;
}

export interface EMIResult {
  emi: number;
  totalPayment: number;
  totalInterest: number;
  schedule: { month: number; principal: number; interest: number; balance: number }[];
}

export interface GratuityResult {
  amount: number;
  eligible: boolean;
  formula: string;
}

// ──────────── CTC to In-Hand ────────────
export function calculateCTCToInHand(
  ctc: number,
  basicPercent: number = 40,
  hraPercent: number = 50,
  state: string = 'karnataka',
  includeGratuity: boolean = true
): SalaryBreakdown {
  const basicSalary = Math.round(ctc * (basicPercent / 100));
  const hra = Math.round(basicSalary * (hraPercent / 100));

  const gratuityAnnual = includeGratuity ? Math.round(basicSalary * 4.81 / 100) : 0;

  const employerPF = Math.round(basicSalary * 0.12);
  const employeePF = Math.round(basicSalary * 0.12);

  const specialAllowance = Math.max(0, ctc - basicSalary - hra - employerPF - gratuityAnnual);

  const grossSalary = basicSalary + hra + specialAllowance;

  const ptKey = state.toLowerCase().replace(/\s+/g, '_') as keyof typeof taxRules.professionalTax;
  const professionalTax = taxRules.professionalTax[ptKey] || 0;

  const totalDeductions = employeePF + professionalTax;
  const inHandSalary = grossSalary - totalDeductions;
  const monthlyInHand = Math.round(inHandSalary / 12);

  return {
    ctc,
    basicSalary,
    hra,
    specialAllowance,
    employerPF,
    employeePF,
    professionalTax,
    grossSalary,
    totalDeductions,
    inHandSalary,
    monthlyInHand,
    gratuity: gratuityAnnual,
  };
}

// ──────────── Income Tax ────────────
function calculateTaxForSlabs(
  taxableIncome: number,
  slabs: TaxSlab[]
): { total: number; breakdown: { slab: string; tax: number }[] } {
  let remaining = taxableIncome;
  let total = 0;
  const breakdown: { slab: string; tax: number }[] = [];

  for (const slab of slabs) {
    if (remaining <= 0) break;
    const max = slab.max ?? Infinity;
    const slabWidth = max - slab.min + 1;
    const taxable = Math.min(remaining, slabWidth);
    const tax = Math.round(taxable * slab.rate / 100);
    total += tax;
    if (tax > 0 || slab.rate > 0) {
      breakdown.push({
        slab: `₹${formatNum(slab.min)} - ${slab.max ? '₹' + formatNum(slab.max) : 'Above'}`,
        tax,
      });
    }
    remaining -= taxable;
  }

  return { total, breakdown };
}

function calculateSurcharge(taxBeforeSurcharge: number, taxableIncome: number, surchargeSlabs: SurchargeSlab[]): number {
  for (let i = surchargeSlabs.length - 1; i >= 0; i--) {
    const s = surchargeSlabs[i];
    if (taxableIncome >= s.min) {
      return Math.round(taxBeforeSurcharge * s.rate / 100);
    }
  }
  return 0;
}

export function calculateIncomeTax(
  grossIncome: number,
  regime: 'old' | 'new',
  deductions80C: number = 0,
  deductions80D: number = 0,
  section24b: number = 0,
  nps80CCD: number = 0,
  otherDeductions: number = 0
): TaxResult {
  const rules = regime === 'new' ? taxRules.newRegime : taxRules.oldRegime;

  let taxableIncome = grossIncome - rules.standardDeduction;

  if (regime === 'old') {
    const old = taxRules.oldRegime;
    taxableIncome -= Math.min(deductions80C, old.section80C);
    taxableIncome -= Math.min(deductions80D, old.section80D.self + old.section80D.parents);
    taxableIncome -= Math.min(section24b, old.section24b);
    taxableIncome -= Math.min(nps80CCD, old.nps80CCD);
    taxableIncome -= otherDeductions;
  }

  taxableIncome = Math.max(0, taxableIncome);

  const { total: taxBeforeCess, breakdown } = calculateTaxForSlabs(taxableIncome, rules.slabs as TaxSlab[]);

  // Rebate under 87A
  let rebate = 0;
  if (taxableIncome <= rules.rebate87A.limit) {
    rebate = Math.min(taxBeforeCess, rules.rebate87A.maxRebate);
  }

  // Surcharge slabs are the same for both regimes
  const surchargeSlabs = taxRules.newRegime.surcharge as SurchargeSlab[];

  const taxAfterRebate = Math.max(0, taxBeforeCess - rebate);
  const surcharge = calculateSurcharge(taxAfterRebate, taxableIncome, surchargeSlabs);
  const cess = Math.round((taxAfterRebate + surcharge) * rules.cess / 100);
  const totalTax = taxAfterRebate + surcharge + cess;

  const effectiveRate = grossIncome > 0 ? Math.round((totalTax / grossIncome) * 10000) / 100 : 0;

  return {
    taxableIncome,
    taxBeforeCess,
    surcharge,
    cess,
    totalTax,
    rebate,
    effectiveRate,
    slabBreakdown: breakdown,
  };
}

export function compareTaxRegimes(
  grossIncome: number,
  deductions80C: number = 0,
  deductions80D: number = 0,
  section24b: number = 0,
  nps80CCD: number = 0,
  otherDeductions: number = 0
): TaxComparison {
  const oldResult = calculateIncomeTax(grossIncome, 'old', deductions80C, deductions80D, section24b, nps80CCD, otherDeductions);
  const newResult = calculateIncomeTax(grossIncome, 'new');

  const savings = Math.abs(oldResult.totalTax - newResult.totalTax);
  const betterRegime = oldResult.totalTax <= newResult.totalTax ? 'old' : 'new';

  let reason: string;
  if (betterRegime === 'old') {
    reason = `Old regime saves you ₹${formatNum(savings)} because your deductions (80C, 80D, HRA, etc.) of ₹${formatNum(deductions80C + deductions80D + section24b + nps80CCD + otherDeductions)} significantly reduce taxable income.`;
  } else {
    reason = `New regime saves you ₹${formatNum(savings)} because the lower slab rates and higher standard deduction (₹75,000) outweigh your deductions.`;
  }

  return { oldRegime: oldResult, newRegime: newResult, savings, betterRegime, reason };
}

// ──────────── HRA Exemption ────────────
export function calculateHRAExemption(
  basicSalary: number,
  hraReceived: number,
  rentPaid: number,
  isMetro: boolean
): HRAExemption {
  const rentMinus10 = Math.max(0, rentPaid - (basicSalary * 0.10));
  const percentOfBasic = basicSalary * (isMetro ? 0.50 : 0.40);
  const exemptedAmount = Math.min(hraReceived, rentMinus10, percentOfBasic);
  const taxableHRA = Math.max(0, hraReceived - exemptedAmount);

  return {
    actualHRA: hraReceived,
    rentMinus10: Math.round(rentMinus10),
    percentOfBasic: Math.round(percentOfBasic),
    exemptedAmount: Math.round(exemptedAmount),
    taxableHRA: Math.round(taxableHRA),
  };
}

// ──────────── Gratuity ────────────
export function calculateGratuity(
  lastBasicSalary: number,
  yearsOfService: number,
  lastDA: number = 0
): GratuityResult {
  const eligible = yearsOfService >= taxRules.gratuity.minYears;
  const monthlyWage = lastBasicSalary + lastDA;
  const amount = Math.min(
    Math.round((monthlyWage * taxRules.gratuity.factor * yearsOfService) / taxRules.gratuity.divisor),
    taxRules.gratuity.maxAmount
  );
  const formula = `(₹${formatNum(monthlyWage)} × 15 × ${yearsOfService}) ÷ 26 = ₹${formatNum(amount)}`;

  return { amount, eligible, formula };
}

// ──────────── EMI ────────────
export function calculateEMI(
  principal: number,
  annualRate: number,
  tenureMonths: number
): EMIResult {
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) {
    const emi = Math.round(principal / tenureMonths);
    return {
      emi,
      totalPayment: emi * tenureMonths,
      totalInterest: 0,
      schedule: [],
    };
  }

  const emi = Math.round(
    principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths) /
    (Math.pow(1 + monthlyRate, tenureMonths) - 1)
  );

  const totalPayment = emi * tenureMonths;
  const totalInterest = totalPayment - principal;

  const schedule: { month: number; principal: number; interest: number; balance: number }[] = [];
  let balance = principal;
  for (let i = 1; i <= Math.min(tenureMonths, 360); i++) {
    const interest = Math.round(balance * monthlyRate);
    const principalPart = emi - interest;
    balance = Math.max(0, balance - principalPart);
    schedule.push({ month: i, principal: principalPart, interest, balance });
  }

  return { emi, totalPayment, totalInterest, schedule };
}

// ──────────── Helpers ────────────
export function formatNum(n: number): string {
  return n.toLocaleString('en-IN');
}

export function formatCurrency(n: number): string {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)} L`;
  return `₹${formatNum(n)}`;
}

export function getStatesList(): { value: string; label: string }[] {
  return Object.entries(taxRules.stateLabels).map(([value, label]) => ({
    value,
    label: label as string,
  }));
}

export function getProfessionalTax(state: string): number {
  const key = state.toLowerCase().replace(/\s+/g, '_') as keyof typeof taxRules.professionalTax;
  return taxRules.professionalTax[key] || 0;
}
