import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import InvestmentForm from '../../../components/InvestmentForm/InvestmentForm';
import './SWP.css';

function SWP() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="investment-page swp-page">
      <Navbar />
      <InvestmentForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        investmentType="SWP"
      />

      {/* Hero Section - Unique SWP Income Design */}
      <section className="swp-hero">
        <div className="swp-hero__backdrop">
          <div className="swp-hero__gradient"></div>
          <div className="swp-hero__blur swp-hero__blur--one"></div>
          <div className="swp-hero__blur swp-hero__blur--two"></div>
          <div className="growth-chart-visual">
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
                  d="M 20 140 L 60 125 L 100 110 L 140 100 L 180 95 L 220 90 L 240 88 L 240 160 L 20 160 Z"
                />
                <path
                  className="chart-line"
                  d="M 20 140 L 60 125 L 100 110 L 140 100 L 180 95 L 220 90 L 240 88"
                />
                <circle cx="240" cy="88" r="4" fill="rgba(255,255,255,0.9)" />
              </svg>
            </div>
          </div>
        </div>

        <div className="swp-hero__grid">
          <div className="swp-hero__content">
            <div className="hero-eyebrow">
              <span>Regular Income</span>
              <span className="pill">Systematic Withdrawal</span>
            </div>
            <h1>
              Generate Regular Income with
              <span className="hero-gradient-text"> SWP</span>
              <br />
              Systematic Withdrawal Plan
            </h1>
            <p>
              SWP (Systematic Withdrawal Plan) allows you to withdraw a fixed amount regularly from your 
              mutual fund investments. Perfect for retirees or those seeking regular income, SWP helps you 
              maintain liquidity while your remaining investment continues to grow. Set it up once and receive 
              regular payouts automatically.
            </p>
            <div className="cta-row">
              <button className="btn-primary" onClick={() => setIsFormOpen(true)}>
                Set Up SWP
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button className="btn-secondary">
                Calculate Income
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-5m-3 5h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
            <div className="hero-feature-ribbon">
              <div>
                <h3>Regular</h3>
                <p>Withdrawals</p>
              </div>
              <div>
                <h3>Tax</h3>
                <p>Efficient</p>
              </div>
              <div>
                <h3>Auto</h3>
                <p>Processing</p>
              </div>
            </div>
          </div>

          <div className="swp-hero__visual">
            <div className="swp-dashboard">
              <div className="dashboard-header">
                <h3>My SWP Account</h3>
                <div className="trend">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="12" height="12">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  <span>Active</span>
                </div>
              </div>
              <div className="swp-value">
                <div className="label">Monthly Withdrawal</div>
                <div className="value">₹25,000</div>
                <div className="return">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  Remaining: ₹15L
                </div>
              </div>
              <div className="fund-breakdown">
                <div className="fund-item income">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Monthly Income</div>
                    <div className="fund-item-type">Regular Payout</div>
                  </div>
                  <div className="fund-item-value">₹25K</div>
                </div>
                <div className="fund-item growth">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Corpus Growth</div>
                    <div className="fund-item-type">Continues Growing</div>
                  </div>
                  <div className="fund-item-value">12%</div>
                </div>
                <div className="fund-item tax">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Tax Efficient</div>
                    <div className="fund-item-type">Lower Tax Impact</div>
                  </div>
                  <div className="fund-item-value">✓</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="life-feature-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose SWP</h2>
            <p>SWP helps you generate regular income from your mutual fund investments while the remaining corpus continues to grow, making it ideal for retirement planning</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                SWP is perfect for investors who need regular income from their investments, such as retirees 
                or those seeking monthly cash flow. Instead of withdrawing the entire corpus, SWP allows you 
                to withdraw a fixed amount regularly (monthly, quarterly, or annually) while your remaining 
                investment continues to grow.
              </p>
              <p>
                SWP is more tax-efficient than fixed deposits for generating regular income, especially for 
                debt funds held for more than 3 years. You can set up SWP from any mutual fund scheme, 
                choose the withdrawal frequency and amount, and the fund house will automatically process 
                your withdrawals.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Regular Income</h3>
                <p>Withdraw a fixed amount regularly (monthly/quarterly/annually) as per your needs</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3>Corpus Growth</h3>
                <p>Your remaining investment continues to grow while you receive regular payouts</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3>Tax Efficiency</h3>
                <p>More tax-efficient than FDs for regular income, especially for long-term debt funds</p>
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
              <h3>Regular Income</h3>
              <p>Withdraw a fixed amount regularly (monthly, quarterly, or annually) to meet your income needs</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">02</div>
              <h3>Corpus Continues Growing</h3>
              <p>Your remaining investment continues to grow while you receive regular payouts</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">03</div>
              <h3>Flexible Withdrawal</h3>
              <p>Choose withdrawal frequency (monthly/quarterly/annually) and amount as per your needs</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">04</div>
              <h3>Tax Efficiency</h3>
              <p>More tax-efficient than fixed deposits for generating regular income, especially for long-term investments</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">05</div>
              <h3>Automatic Processing</h3>
              <p>Set it up once and receive regular payouts automatically without manual intervention</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">06</div>
              <h3>Ideal for Retirement</h3>
              <p>Perfect for retirees who need regular income while maintaining their investment corpus</p>
            </div>
          </div>
        </div>
      </section>

      <section className="life-final-cta">
        <div className="container final-cta-card">
          <div>
            <h2>Set Up Your SWP Today</h2>
            <p>Start generating regular income from your investments. Our experts will help you set up SWP, choose the right withdrawal frequency and amount, and optimize your tax efficiency.</p>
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

export default SWP;

