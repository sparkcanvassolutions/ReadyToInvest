import Link from "next/link";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-inner">
                <div className="footer-brand">
                    <h3>
                        <span className="nav-logo-icon" style={{ width: 28, height: 28, fontSize: '0.9rem', borderRadius: 8 }}>📈</span>
                        ReadyToInvest.in
                    </h3>
                    <p>
                        India&apos;s smartest free salary and investment toolkit. Calculate, compare, and
                        understand your finances — powered by AI. 100% free, no login, no
                        data uploaded.
                    </p>
                </div>

                <div className="footer-col">
                    <h4>Calculators</h4>
                    <Link href="/calculators/ctc-to-inhand">CTC to In-Hand</Link>
                    <Link href="/calculators/income-tax">Income Tax</Link>
                    <Link href="/calculators/hra-exemption">HRA Exemption</Link>
                    <Link href="/calculators/gratuity">Gratuity</Link>
                    <Link href="/calculators/emi">EMI Calculator</Link>
                </div>

                <div className="footer-col">
                    <h4>AI Tools</h4>
                    <Link href="/ai/explain-my-salary">Explain My Salary</Link>
                </div>

                <div className="footer-col">
                    <h4>Legal</h4>
                    <Link href="/privacy">Privacy Policy</Link>
                    <Link href="/disclaimer">Disclaimer</Link>
                    <Link href="/about">About Us</Link>
                </div>
            </div>

            <div className="footer-disclaimer">
                ⚠️ <strong>Disclaimer:</strong> All calculators provide estimates based on
                current Indian tax laws (FY 2025-26). These are for informational
                purposes only. Consult a qualified Chartered Accountant or tax advisor for
                precise calculations and personalized advice. We are not responsible for
                decisions made based on these calculations. All processing happens in your
                browser — no data is uploaded to any server.
            </div>

            <div className="footer-bottom">
                <span>
                    © {new Date().getFullYear()} ReadyToInvest.in. All rights reserved.
                </span>
                <span>Made with 💜 in India</span>
            </div>
        </footer>
    );
}
