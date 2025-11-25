import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import InvestmentForm from '../../../components/InvestmentForm/InvestmentForm';
import './MutualFund.css';

function MutualFund() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="investment-page mutual-fund-page">
      <Navbar />
      <InvestmentForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        investmentType="Mutual Fund"
      />

      {/* Hero Section - Unique Growth Design */}
      <section className="mutual-fund-hero">
        <div className="mutual-fund-hero__backdrop">
          <div className="mutual-fund-hero__gradient"></div>
          <div className="mutual-fund-hero__blur mutual-fund-hero__blur--one"></div>
          <div className="mutual-fund-hero__blur mutual-fund-hero__blur--two"></div>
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
                  d="M 20 120 L 60 100 L 100 80 L 140 60 L 180 50 L 220 40 L 240 35 L 240 160 L 20 160 Z"
                />
                <path
                  className="chart-line"
                  d="M 20 120 L 60 100 L 100 80 L 140 60 L 180 50 L 220 40 L 240 35"
                />
                <circle cx="240" cy="35" r="4" fill="rgba(255,255,255,0.9)" />
              </svg>
            </div>
          </div>
        </div>

        <div className="mutual-fund-hero__grid">
          <div className="mutual-fund-hero__content">
            <div className="hero-eyebrow">
              <span>Wealth Building</span>
              <span className="pill">Diversified Portfolio</span>
            </div>
            <h1>
              Grow Your Wealth with
              <span className="hero-gradient-text"> Mutual Funds</span>
              <br />
              Start from Just ₹500
            </h1>
            <p>
              Mutual funds offer a smart way to invest in the stock market without picking individual stocks. 
              With professional fund management, diversification, and the power of compounding, build your wealth 
              systematically. Choose from equity, debt, hybrid, and more fund categories tailored to your goals.
            </p>
            <div className="cta-row">
              <button className="btn-primary" onClick={() => setIsFormOpen(true)}>
                Start Investing
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button className="btn-secondary">
                Explore Funds
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
            <div className="hero-feature-ribbon">
              <div>
                <h3>12-15%</h3>
                <p>Annual returns</p>
              </div>
              <div>
                <h3>₹500</h3>
                <p>Min investment</p>
              </div>
              <div>
                <h3>1000+</h3>
                <p>Fund options</p>
              </div>
            </div>
          </div>

          <div className="mutual-fund-hero__visual">
            <div className="portfolio-dashboard">
              <div className="dashboard-header">
                <h3>My Portfolio</h3>
                <div className="trend">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="12" height="12">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  <span>Growing</span>
                </div>
              </div>
              <div className="portfolio-value">
                <div className="label">Total Value</div>
                <div className="value">₹2,50,000</div>
                <div className="return">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  +18.5% Returns
                </div>
              </div>
              <div className="fund-breakdown">
                <div className="fund-item equity">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Equity Funds</div>
                    <div className="fund-item-type">Growth Focused</div>
                  </div>
                  <div className="fund-item-value">₹1.5L</div>
                </div>
                <div className="fund-item debt">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Debt Funds</div>
                    <div className="fund-item-type">Stable Returns</div>
                  </div>
                  <div className="fund-item-value">₹75K</div>
                </div>
                <div className="fund-item hybrid">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Hybrid Funds</div>
                    <div className="fund-item-type">Balanced</div>
                  </div>
                  <div className="fund-item-value">₹25K</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="life-feature-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Invest in Mutual Funds</h2>
            <p>Mutual funds pool money from multiple investors to invest in a diversified portfolio of stocks, bonds, and other securities, managed by professional fund managers</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                Mutual funds are one of the most popular investment vehicles in India, offering a perfect balance 
                of risk and returns. They allow you to invest in a diversified portfolio managed by professional 
                fund managers, even with small amounts. Whether you're saving for retirement, your child's education, 
                or building wealth, mutual funds can help you achieve your financial goals.
              </p>
              <p>
                With options ranging from equity funds for long-term growth, debt funds for stability, to hybrid 
                funds for balanced returns, mutual funds cater to every investor profile. Start with as little as 
                ₹500 through SIP (Systematic Investment Plan) and benefit from rupee cost averaging and the power 
                of compounding.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3>Professional Management</h3>
                <p>Expert fund managers make investment decisions based on research and market analysis</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3>Diversification</h3>
                <p>Spread your risk across multiple stocks and sectors with a single investment</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Low Entry Barrier</h3>
                <p>Start investing with as little as ₹500 through SIP or lump sum investments</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="life-plans">
        <div className="container">
          <h2 className="section-title">Key Benefits</h2>
          <div className="plan-grid">
            <div className="plan-card">
              <div className="plan-tag">01</div>
              <h3>Diversification</h3>
              <p>Invest in a basket of securities across different sectors and companies, reducing risk</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">02</div>
              <h3>Professional Management</h3>
              <p>Expert fund managers handle investment decisions, research, and portfolio rebalancing</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">03</div>
              <h3>Liquidity</h3>
              <p>Easy to buy and sell mutual fund units, with most funds offering daily liquidity</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">04</div>
              <h3>SIP Facility</h3>
              <p>Invest regularly through Systematic Investment Plans starting from ₹500 per month</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">05</div>
              <h3>Tax Benefits</h3>
              <p>ELSS funds offer tax deductions under Section 80C up to ₹1.5 lakh per year</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">06</div>
              <h3>Transparency</h3>
              <p>Regular updates on portfolio holdings, NAV, and fund performance with full disclosure</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="life-final-cta">
        <div className="container final-cta-card">
          <div>
            <h2>Start Your Mutual Fund Investment Journey Today</h2>
            <p>Every day you wait is a day of potential returns missed. Get expert guidance to choose the right mutual funds based on your risk profile, investment horizon, and financial goals. Our advisors will help you build a diversified portfolio.</p>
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

export default MutualFund;

