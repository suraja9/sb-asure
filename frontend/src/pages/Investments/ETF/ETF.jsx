import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import InvestmentForm from '../../../components/InvestmentForm/InvestmentForm';
import './ETF.css';

function ETF() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="investment-page etf-page">
      <Navbar />
      <InvestmentForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        investmentType="ETF"
      />

      {/* Hero Section - Unique ETF Design */}
      <section className="etf-hero">
        <div className="etf-hero__backdrop">
          <div className="etf-hero__gradient"></div>
          <div className="etf-hero__blur etf-hero__blur--one"></div>
          <div className="etf-hero__blur etf-hero__blur--two"></div>
          <div className="index-tracker-visual">
            <div className="tracker-container">
              <svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="trackerGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                  </linearGradient>
                </defs>
                <path
                  className="tracker-area"
                  d="M 20 140 L 60 120 L 100 100 L 140 75 L 180 60 L 220 45 L 240 40 L 240 160 L 20 160 Z"
                />
                <path
                  className="tracker-line"
                  d="M 20 140 L 60 120 L 100 100 L 140 75 L 180 60 L 220 45 L 240 40"
                />
                <circle cx="240" cy="40" r="4" fill="rgba(255,255,255,0.9)" />
              </svg>
            </div>
          </div>
        </div>

        <div className="etf-hero__grid">
          <div className="etf-hero__content">
            <div className="hero-eyebrow">
              <span>Passive Investing</span>
              <span className="pill">Low Cost</span>
            </div>
            <h1>
              Invest in
              <span className="hero-gradient-text"> Exchange Traded Funds</span>
              <br />
              Trade Like Stocks, Diversify Like Funds
            </h1>
            <p>
              ETFs combine the best of both worlds: the diversification of mutual funds with the flexibility of stocks. 
              Track market indices like Nifty 50, Sensex, or sector-specific indices with low expense ratios (0.1-0.5%), 
              real-time trading, and complete transparency. Perfect for cost-conscious investors seeking market exposure.
            </p>
            <div className="cta-row">
              <button className="btn-primary" onClick={() => setIsFormOpen(true)}>
                Start Investing
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button className="btn-secondary">
                Explore ETFs
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
            <div className="hero-feature-ribbon">
              <div>
                <h3>0.1-0.5%</h3>
                <p>Expense ratio</p>
              </div>
              <div>
                <h3>Real-time</h3>
                <p>Trading</p>
              </div>
              <div>
                <h3>100+</h3>
                <p>ETF options</p>
              </div>
            </div>
          </div>

          <div className="etf-hero__visual">
            <div className="portfolio-dashboard">
              <div className="dashboard-header">
                <h3>ETF Portfolio</h3>
                <div className="trend">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="12" height="12">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  <span>Active</span>
                </div>
              </div>
              <div className="portfolio-value">
                <div className="label">Total Value</div>
                <div className="value">₹3,20,000</div>
                <div className="return">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  +16.8% Returns
                </div>
              </div>
              <div className="fund-breakdown">
                <div className="fund-item equity">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Nifty 50 ETF</div>
                    <div className="fund-item-type">Index Tracking</div>
                  </div>
                  <div className="fund-item-value">₹2L</div>
                </div>
                <div className="fund-item debt">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Bank ETF</div>
                    <div className="fund-item-type">Sector Specific</div>
                  </div>
                  <div className="fund-item-value">₹80K</div>
                </div>
                <div className="fund-item hybrid">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Gold ETF</div>
                    <div className="fund-item-type">Commodity</div>
                  </div>
                  <div className="fund-item-value">₹40K</div>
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
            <h2>Why Invest in ETFs</h2>
            <p>ETFs offer a cost-effective way to invest in diversified portfolios, track market indices, and trade like stocks with real-time pricing</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                ETFs are ideal for investors who want the benefits of mutual funds (diversification, professional 
                management) with the flexibility of stocks (real-time trading, intraday liquidity). They track 
                underlying indices like Nifty 50, Sensex, or sector-specific indices, providing exposure to 
                entire markets or sectors with a single investment.
              </p>
              <p>
                With expense ratios as low as 0.1-0.5% (much lower than actively managed funds), ETFs are perfect 
                for cost-conscious investors. They offer transparency (you know exactly what you're investing in), 
                tax efficiency, and the ability to trade throughout the day at market prices. Start with any amount 
                and build a diversified portfolio that tracks the market.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Ultra Low Cost</h3>
                <p>Expense ratios as low as 0.1-0.5%, significantly lower than actively managed mutual funds</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3>Real-time Trading</h3>
                <p>Buy and sell ETFs throughout the trading day at market prices, just like stocks</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3>Complete Transparency</h3>
                <p>Know exactly what you're investing in with daily disclosure of portfolio holdings</p>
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
              <h3>Low Expense Ratio</h3>
              <p>Expense ratios as low as 0.1-0.5%, saving you money compared to actively managed funds</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">02</div>
              <h3>Real-time Trading</h3>
              <p>Trade ETFs throughout the day at market prices, with intraday liquidity like stocks</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">03</div>
              <h3>Diversification</h3>
              <p>Invest in entire indices or sectors with a single ETF, spreading risk across multiple stocks</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">04</div>
              <h3>Transparency</h3>
              <p>Daily disclosure of portfolio holdings, so you know exactly what you're investing in</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">05</div>
              <h3>Tax Efficiency</h3>
              <p>Lower tax impact compared to mutual funds, with no entry/exit loads</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">06</div>
              <h3>Flexibility</h3>
              <p>Start with any amount, invest through SIP or lump sum, and exit anytime during market hours</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="life-final-cta">
        <div className="container final-cta-card">
          <div>
            <h2>Start Your ETF Investment Journey Today</h2>
            <p>Every day you wait is a day of potential returns missed. Get expert guidance to choose the right ETFs based on your risk profile, investment horizon, and financial goals. Our advisors will help you build a low-cost, diversified portfolio that tracks the market.</p>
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

export default ETF;
