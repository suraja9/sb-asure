import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import InvestmentForm from '../../../components/InvestmentForm/InvestmentForm';
import './ELSS.css';

function ELSS() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="investment-page elss-page">
      <Navbar />
      <InvestmentForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        investmentType="ELSS"
      />

      <section className="elss-hero">
        <div className="elss-hero__backdrop">
          <div className="elss-hero__gradient"></div>
          <div className="elss-hero__blur elss-hero__blur--one"></div>
          <div className="elss-hero__blur elss-hero__blur--two"></div>
        </div>

        <div className="elss-hero__grid">
          <div className="elss-hero__content">
            <div className="hero-eyebrow">
              <span>Tax Efficiency 2025</span>
              <span className="pill">Section 80C Advantage</span>
            </div>
            <h1>
              Turn Tax Savings into
              <span className="hero-gradient-text"> Long-Term Equity Growth</span>
            </h1>
            <p>
              ELSS (Equity Linked Savings Scheme) pairs the discipline of a three-year lock-in with the
              growth potential of diversified equity funds. Automate SIPs, claim up to ₹1.5 lakh in deductions,
              and let compounding work through every market cycle.
            </p>
            <div className="cta-row">
              <button className="btn-primary" onClick={() => setIsFormOpen(true)}>
                Start Tax Saving
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button className="btn-secondary" onClick={() => setIsFormOpen(true)}>
                See Eligible Funds
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 10-14 0 7 7 0 0014 0z" />
                </svg>
              </button>
            </div>
            <div className="hero-feature-ribbon">
              <div>
                <h3>₹1.5L</h3>
                <p>80C deduction</p>
              </div>
              <div>
                <h3>3 Years</h3>
                <p>Mandatory lock-in</p>
              </div>
              <div>
                <h3>₹46,800*</h3>
                <p>Max tax saved</p>
              </div>
            </div>
            <p className="hero-note">*Assuming taxpayer in the 30% slab</p>
            <div className="elss-hero__metrics">
              <div className="metric-card">
                <span>Goal Based SIP</span>
                <strong>₹5,000 / month</strong>
                <p>Targets ₹4.2L corpus in 5 years</p>
              </div>
              <div className="metric-card">
                <span>Risk Profile</span>
                <strong>Moderate Aggressive</strong>
                <p>Diversified multi-cap ELSS blend</p>
              </div>
            </div>
          </div>

          <div className="elss-hero__visual">
            <div className="tax-dashboard">
              <div className="dashboard-header">
                <h3>ELSS Planner</h3>
                <div className="tag">FY 24-25</div>
              </div>
              <div className="dashboard-spotlight">
                <div>
                  <p>Total Investment</p>
                  <h4>₹1,50,000</h4>
                </div>
                <div className="spotlight-return">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12l5 5L20 7" />
                  </svg>
                  <div>
                    <p>Projected Value</p>
                    <strong>₹2,10,000</strong>
                  </div>
                </div>
              </div>
              <div className="dashboard-breakdown">
                <div className="breakdown-card">
                  <span className="label">Tax Saved</span>
                  <h5>₹46,800</h5>
                  <p>At 30% slab incl. cess</p>
                </div>
                <div className="breakdown-card">
                  <span className="label">Lock-in Ends</span>
                  <h5>36 Months</h5>
                  <p>Auto-reminders enabled</p>
                </div>
              </div>
              <div className="allocation-list">
                <div className="allocation-item">
                  <div>
                    <strong>Growth Fund</strong>
                    <span>Large & mid-cap focus</span>
                  </div>
                  <div className="allocation-value">
                    55%
                    <span className="pill">Core</span>
                  </div>
                </div>
                <div className="allocation-item">
                  <div>
                    <strong>Flexi Cap Fund</strong>
                    <span>Dynamic opportunistic</span>
                  </div>
                  <div className="allocation-value">
                    30%
                    <span className="pill secondary">Satellite</span>
                  </div>
                </div>
                <div className="allocation-item">
                  <div>
                    <strong>Value Fund</strong>
                    <span>Contrarian bets</span>
                  </div>
                  <div className="allocation-value">
                    15%
                    <span className="pill outline">Alpha</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="elss-about-section">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">Why ELSS now</p>
            <h2>Tax relief today, wealth creation tomorrow</h2>
            <p>
              Unlike vanilla tax-saving instruments, ELSS keeps your money working harder with market-linked returns
              while still giving you the coveted Section 80C deduction.
            </p>
          </div>
          <div className="elss-about-grid">
            <div className="about-text">
              <p>
                Pair your ELSS allocation with automated SIP top-ups and rupee-cost averaging to smooth volatility.
                Our advisors monitor the underlying schemes, rebalance once the lock-in expires, and help you roll the
                corpus into your next goal.
              </p>
              <p>
                Whether you are wrapping up FY tax proofs or planning early for the next financial year, ELSS offers a
                simple bridge between saving taxes and building long-term equity exposure.
              </p>
              <ul className="key-points">
                <li>Shortest lock-in among all 80C options</li>
                <li>Professionally managed, diversified portfolios</li>
                <li>SIP friendly — start from ₹500 per month</li>
                <li>Switch or reinvest post lock-in with guidance</li>
              </ul>
            </div>
            <div className="focus-cards">
              <div className="focus-card">
                <span className="mini-label">Smart automation</span>
                <h3>Auto SIP top-ups</h3>
                <p>Increase by 10% each year to beat inflation and boost corpus without effort.</p>
                </div>
              <div className="focus-card">
                <span className="mini-label">Risk guardrails</span>
                <h3>Portfolio health checks</h3>
                <p>Quarterly reviews ensure your ELSS mix matches your evolving risk appetite.</p>
              </div>
              <div className="focus-card highlight">
                <span className="mini-label">Compliance ready</span>
                <h3>Instant proof kit</h3>
                <p>Download-ready statements for HR submissions and tax filing deadlines.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="elss-benefits-section">
        <div className="container">
          <div className="section-header narrow">
            <h2>Benefits tailored for busy professionals</h2>
            <p>Stay compliant, stay invested, and keep your goals on track with SB Assure.</p>
          </div>
          <div className="benefit-grid">
            <div className="benefit-card">
              <div className="benefit-index">01</div>
              <h3>Instant 80C planning</h3>
              <p>Know exactly how much to invest to close the 80C gap before payroll deadlines.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-index">02</div>
              <h3>Goal-linked SIPs</h3>
              <p>Map each SIP to life goals so you stay invested even after the lock-in ends.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-index">03</div>
              <h3>Research-backed funds</h3>
              <p>Handpicked ELSS schemes evaluated on consistency, drawdowns, and fund manager tenure.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-index">04</div>
              <h3>Liquidity planning</h3>
              <p>Rolling exit and reinvest strategies to keep compounding without breaking compliance.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-index">05</div>
              <h3>Dedicated advisor</h3>
              <p>Human guidance for queries on top-ups, switches, and documentation.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-index">06</div>
              <h3>Performance tracking</h3>
              <p>Unified dashboard that tracks SIP discipline, returns, and tax proofs in one place.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="elss-final-cta">
        <div className="container final-cta-card">
          <div>
            <p className="section-eyebrow">Personalised advisory</p>
            <h2>Schedule a 15-min ELSS strategy call</h2>
            <p>
              Get a curated shortlist, SIP calendar, and tax-proof checklist tailored to your income structure. Your
              ELSS plan can be live before the next payroll cycle.
            </p>
            <div className="cta-bullets">
              <span>Fund shortlist</span>
              <span>Portfolio alignment</span>
              <span>Tax proof support</span>
            </div>
          </div>
          <button className="btn-primary" onClick={() => setIsFormOpen(true)}>
            Book A Call
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default ELSS;


