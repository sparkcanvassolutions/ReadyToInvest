import Link from "next/link";

const tools = [
  {
    icon: "💰",
    color: "purple",
    title: "CTC to In-Hand Salary",
    desc: "Enter your CTC and see your exact monthly take-home salary with full breakdown of deductions.",
    tag: "Most Popular",
    href: "/calculators/ctc-to-inhand",
  },
  {
    icon: "📊",
    color: "green",
    title: "Income Tax Calculator",
    desc: "Calculate income tax under old and new regime. Compare which saves you more money.",
    tag: "Tax Season",
    href: "/calculators/income-tax",
  },
  {
    icon: "🏠",
    color: "amber",
    title: "HRA Exemption Calculator",
    desc: "Find out how much HRA exemption you can claim based on rent, salary, and city.",
    tag: "Save Tax",
    href: "/calculators/hra-exemption",
  },
  {
    icon: "🏆",
    color: "red",
    title: "Gratuity Calculator",
    desc: "Calculate your gratuity amount based on years of service and last drawn salary.",
    tag: "Retirement",
    href: "/calculators/gratuity",
  },
  {
    icon: "🏦",
    color: "blue",
    title: "EMI Calculator",
    desc: "Calculate monthly EMI for home loan, car loan, or personal loan with amortization schedule.",
    tag: "Loans",
    href: "/calculators/emi",
  },
  {
    icon: "✨",
    color: "pink",
    title: "Explain My Salary — AI",
    desc: "Enter your CTC and let AI explain every deduction, suggest tax-saving tips, and recommend the best regime.",
    tag: "AI Powered",
    href: "/ai/explain-my-salary",
  },
];

const features = [
  { icon: "🔒", title: "100% Private", desc: "All calculations run in your browser. Zero data uploaded." },
  { icon: "⚡", title: "Instant Results", desc: "No loading. Calculations happen in real-time as you type." },
  { icon: "🆓", title: "Completely Free", desc: "No login, no signup, no hidden fees. Free forever." },
  { icon: "🤖", title: "AI Powered", desc: "Get human-readable explanations of your salary breakdown." },
  { icon: "📱", title: "Mobile First", desc: "Works perfectly on phone, tablet, and desktop." },
  { icon: "🇮🇳", title: "India Specific", desc: "Built for Indian tax laws, EPF, HRA, and gratuity rules." },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="hero">
        <div className="container">
          <div className="hero-badge">🚀 India&apos;s Smartest Free Salary & Investment Toolkit</div>
          <h1>
            Understand Your Salary.
            <br />
            <span className="gradient-text">Save More Money.</span>
          </h1>
          <p>
            Calculate CTC to in-hand, compare tax regimes, find HRA exemption,
            gratuity, EMI — all with AI-powered explanations. Free. Private.
            India-specific.
          </p>
          <div className="hero-actions">
            <Link href="/calculators/ctc-to-inhand" className="btn btn-primary">
              💰 Calculate My Salary
            </Link>
            <Link href="/ai/explain-my-salary" className="btn btn-secondary">
              ✨ AI Salary Explainer
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <div className="stats-bar">
        <div className="stat-item">
          <div className="stat-value">6+</div>
          <div className="stat-label">Free Tools</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">0</div>
          <div className="stat-label">Data Uploaded</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">AI</div>
          <div className="stat-label">Powered Insights</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">FY26</div>
          <div className="stat-label">Tax Rules Updated</div>
        </div>
      </div>

      {/* ── Tools Grid ── */}
      <section className="section" id="tools">
        <div className="section-header">
          <h2>Financial Tools That Actually Help</h2>
          <p>
            No clutter, no ads wall, no forced signups. Just tools that work.
          </p>
        </div>
        <div className="tools-grid">
          {tools.map((tool) => (
            <Link href={tool.href} key={tool.href} className="tool-card">
              <div className={`tool-card-icon ${tool.color}`}>{tool.icon}</div>
              <h3>{tool.title}</h3>
              <p>{tool.desc}</p>
              <span className="tool-card-tag">{tool.tag}</span>
              <span className="tool-card-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section className="section">
        <div className="section-header">
          <h2>Why ReadyToInvest?</h2>
          <p>Built different from the cluttered finance sites you&apos;re used to.</p>
        </div>
        <div className="features-list">
          {features.map((f) => (
            <div className="feature-item" key={f.title}>
              <span className="feature-icon">{f.icon}</span>
              <div>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SEO Content ── */}
      <section className="section">
        <div style={{ maxWidth: 700, margin: '0 auto', padding: '0 24px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 16 }}>
            Free Salary Calculator for India — FY 2025-26
          </h2>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.8 }}>
            <p style={{ marginBottom: 16 }}>
              ReadyToInvest.in is a free, privacy-first salary and tax calculator built
              specifically for Indian salaried employees. Whether you&apos;re a fresher
              joining your first job or an experienced professional switching roles,
              understanding your CTC (Cost to Company) vs actual in-hand salary is
              crucial for financial planning.
            </p>
            <p style={{ marginBottom: 16 }}>
              Our <strong>CTC to In-Hand Salary Calculator</strong> breaks down your
              annual CTC into basic salary, HRA, special allowances, PF deductions,
              professional tax, and shows your exact monthly take-home salary. The{" "}
              <strong>Income Tax Calculator</strong> compares your tax liability under
              both the Old and New Tax Regime (updated for Budget 2025) and tells you
              which one saves you more.
            </p>
            <p style={{ marginBottom: 16 }}>
              Unlike other calculators, ReadyToInvest.in is{" "}
              <strong>100% client-side</strong> — your salary data never leaves your
              browser. No login required, no data stored, no hidden charges. We also
              offer an AI-powered &quot;Explain My Salary&quot; feature that translates
              complex HR jargon into simple language anyone can understand.
            </p>
            <p>
              Tools available: In-Hand Salary Calculator, Income Tax Calculator (Old vs
              New Regime), HRA Exemption Calculator, Gratuity Calculator, EMI
              Calculator, and AI Salary Explainer. All updated for Financial Year
              2025-26.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
