import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import InvestmentForm from '../../../components/InvestmentForm/InvestmentForm';
import './NPS.css';

function NPS() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="investment-page nps-page">
      <Navbar />
      <InvestmentForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        investmentType="NPS"
      />

      {/* Hero Section - Unique Retirement Design */}
      <section className="nps-hero">
        <div className="nps-hero__backdrop">
          <div className="nps-hero__gradient"></div>
          <div className="nps-hero__blur nps-hero__blur--one"></div>
          <div className="nps-hero__blur nps-hero__blur--two"></div>
          <div className="retirement-chart-visual">
            <div className="chart-container">
              <svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                  </linearGradient>
                </defs>
                <path
                  className="chart-area"
                  d="M 20 130 L 60 115 L 100 95 L 140 75 L 180 60 L 220 50 L 240 45 L 240 160 L 20 160 Z"
                />
                <path
                  className="chart-line"
                  d="M 20 130 L 60 115 L 100 95 L 140 75 L 180 60 L 220 50 L 240 45"
                />
                <circle cx="240" cy="45" r="4" fill="rgba(255,255,255,0.9)" />
              </svg>
            </div>
          </div>
        </div>

        <div className="nps-hero__grid">
          <div className="nps-hero__content">
            <div className="hero-eyebrow">
              <span>Retirement Planning</span>
              <span className="pill">Pension Scheme</span>
            </div>
            <h1>
              Secure Your Retirement with
              <span className="hero-gradient-text"> National Pension System</span>
              <br />
              Build Your Pension Corpus
            </h1>
            <p>
              NPS (National Pension System) is a government-backed retirement planning scheme that helps you 
              build a retirement corpus through regular contributions. Enjoy tax benefits up to ₹2 lakh 
              (₹1.5L under Section 80C + ₹50K under Section 80CCD(1B)), with the flexibility to choose your 
              investment mix and secure your financial future.
            </p>
            <div className="cta-row">
              <button className="btn-primary" onClick={() => setIsFormOpen(true)}>
                Open NPS Account
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button className="btn-secondary">
                Calculate Pension
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-5m-3 5h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
            <div className="hero-feature-ribbon">
              <div>
                <h3>₹2L</h3>
                <p>Tax benefits</p>
              </div>
              <div>
                <h3>8-10%</h3>
                <p>Annual returns</p>
              </div>
              <div>
                <h3>60 Years</h3>
                <p>Retirement age</p>
              </div>
            </div>
          </div>

          <div className="nps-hero__visual">
            <div className="pension-dashboard">
              <div className="dashboard-header">
                <h3>My NPS Account</h3>
                <div className="trend">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="12" height="12">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  <span>Growing</span>
                </div>
              </div>
              <div className="pension-value">
                <div className="label">Total Corpus</div>
                <div className="value">₹25,00,000</div>
                <div className="return">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  +9.2% Returns
                </div>
              </div>
              <div className="fund-breakdown">
                <div className="fund-item equity">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Equity Funds</div>
                    <div className="fund-item-type">Growth Focused</div>
                  </div>
                  <div className="fund-item-value">50%</div>
                </div>
                <div className="fund-item debt">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Debt Funds</div>
                    <div className="fund-item-type">Stable Returns</div>
                  </div>
                  <div className="fund-item-value">30%</div>
                </div>
                <div className="fund-item govt">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Government Bonds</div>
                    <div className="fund-item-type">Safety & Security</div>
                  </div>
                  <div className="fund-item-value">20%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="life-feature-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose NPS</h2>
            <p>NPS is India's most tax-efficient retirement planning tool, offering dual tax benefits and flexible investment options for building your retirement corpus</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                NPS is a voluntary, long-term retirement savings scheme designed to enable systematic savings 
                during your working life. It offers two types of accounts: Tier-I (mandatory, with tax benefits) 
                and Tier-II (voluntary, without tax benefits). You can choose your asset allocation between 
                equity, corporate bonds, government securities, and alternative investments.
              </p>
              <p>
                With tax benefits up to ₹2 lakh (₹1.5L under Section 80C + ₹50,000 under Section 80CCD(1B)), 
                NPS is one of the most tax-efficient investment options. At retirement (60 years), you can 
                withdraw 60% of the corpus tax-free and use the remaining 40% to purchase an annuity for 
                regular pension income.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Dual Tax Benefits</h3>
                <p>Save up to ₹2 lakh in taxes (₹1.5L under 80C + ₹50K under 80CCD(1B))</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Flexible Investment</h3>
                <p>Choose your asset allocation and switch between fund managers as per your preference</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3>Government Backed</h3>
                <p>Regulated by PFRDA, ensuring safety and transparency in your retirement savings</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="life-plans">
        <div className="container">
          <h2 className="section-title">Key Benefits</h2>
          <div className="plan-grid">
            <div className="plan-card">
              <div className="plan-tag">01</div>
              <h3>Dual Tax Benefits</h3>
              <p>Save up to ₹2 lakh in taxes with ₹1.5L under Section 80C and ₹50K under Section 80CCD(1B)</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">02</div>
              <h3>Flexible Asset Allocation</h3>
              <p>Choose your investment mix between equity, debt, and government securities based on your risk profile</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">03</div>
              <h3>Low Cost</h3>
              <p>One of the lowest expense ratios in the market, ensuring more of your money works for you</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">04</div>
              <h3>Portable Account</h3>
              <p>Your NPS account follows you across jobs and locations, ensuring continuity in retirement planning</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">05</div>
              <h3>Regular Pension</h3>
              <p>At retirement, use 40% of corpus to purchase annuity for regular pension income</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">06</div>
              <h3>Low Minimum Contribution</h3>
              <p>Start with just ₹500 per contribution and contribute as per your convenience</p>
            </div>
          </div>
        </div>
      </section>

      <section className="life-final-cta">
        <div className="container final-cta-card">
          <div>
            <h2>Start Building Your Retirement Corpus Today</h2>
            <p>Don't wait until it's too late. Start investing in NPS today to secure your financial future. Our experts will help you open your NPS account, choose the right asset allocation, and maximize your tax savings.</p>
          </div>
          <button className="btn-primary" onClick={() => setIsFormOpen(true)}>
            Get Started Now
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

export default NPS;

