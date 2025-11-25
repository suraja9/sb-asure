import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import InvestmentForm from '../../../components/InvestmentForm/InvestmentForm';
import './Bonds.css';

function Bonds() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="investment-page bonds-page">
      <Navbar />
      <InvestmentForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        investmentType="Bonds"
      />

      {/* Hero Section - Unique Bonds Stable Design */}
      <section className="bonds-hero">
        <div className="bonds-hero__backdrop">
          <div className="bonds-hero__gradient"></div>
          <div className="bonds-hero__blur bonds-hero__blur--one"></div>
          <div className="bonds-hero__blur bonds-hero__blur--two"></div>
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
                  d="M 20 135 L 60 130 L 100 125 L 140 120 L 180 115 L 220 110 L 240 108 L 240 160 L 20 160 Z"
                />
                <path
                  className="chart-line"
                  d="M 20 135 L 60 130 L 100 125 L 140 120 L 180 115 L 220 110 L 240 108"
                />
                <circle cx="240" cy="108" r="4" fill="rgba(255,255,255,0.9)" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bonds-hero__grid">
          <div className="bonds-hero__content">
            <div className="hero-eyebrow">
              <span>Fixed Income</span>
              <span className="pill">Stable Returns</span>
            </div>
            <h1>
              Invest in
              <span className="hero-gradient-text"> Bonds</span>
              <br />
              Fixed Income, Stable Returns
            </h1>
            <p>
              Bonds are fixed-income securities that provide regular interest payments and return of principal 
              at maturity. Invest in government bonds, corporate bonds, or tax-free bonds to earn stable, 
              predictable returns with lower risk than equities. Perfect for conservative investors seeking 
              regular income and capital preservation.
            </p>
            <div className="cta-row">
              <button className="btn-primary" onClick={() => setIsFormOpen(true)}>
                Invest in Bonds
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button className="btn-secondary">
                Explore Options
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
            <div className="hero-feature-ribbon">
              <div>
                <h3>6-8%</h3>
                <p>Returns</p>
              </div>
              <div>
                <h3>Fixed</h3>
                <p>Income</p>
              </div>
              <div>
                <h3>Low Risk</h3>
                <p>Investment</p>
              </div>
            </div>
          </div>

          <div className="bonds-hero__visual">
            <div className="bonds-dashboard">
              <div className="dashboard-header">
                <h3>Bond Portfolio</h3>
                <div className="trend">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="12" height="12">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  <span>Stable</span>
                </div>
              </div>
              <div className="bonds-value">
                <div className="label">Annual Yield</div>
                <div className="value">7.5%</div>
                <div className="return">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  Maturity: 5 years
                </div>
              </div>
              <div className="fund-breakdown">
                <div className="fund-item govt">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Government Bonds</div>
                    <div className="fund-item-type">AAA Rated</div>
                  </div>
                  <div className="fund-item-value">₹10L</div>
                </div>
                <div className="fund-item corporate">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Corporate Bonds</div>
                    <div className="fund-item-type">High Yield</div>
                  </div>
                  <div className="fund-item-value">₹5L</div>
                </div>
                <div className="fund-item taxfree">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Tax-Free Bonds</div>
                    <div className="fund-item-type">Tax Savings</div>
                  </div>
                  <div className="fund-item-value">₹3L</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="life-feature-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Invest in Bonds</h2>
            <p>Bonds offer stable, predictable returns with lower risk than equities, making them ideal for conservative investors and portfolio diversification</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                Bonds are debt instruments where you lend money to the issuer (government or corporation) 
                in exchange for regular interest payments and return of principal at maturity. They offer 
                stable, predictable returns with lower risk than equities, making them ideal for conservative 
                investors and those seeking regular income.
              </p>
              <p>
                You can invest in various types of bonds: Government bonds (sovereign guarantee), corporate 
                bonds (higher yields), tax-free bonds (tax benefits), and infrastructure bonds. Bonds can 
                be held until maturity for fixed returns or traded in the secondary market for capital gains. 
                They provide excellent portfolio diversification and act as a hedge against equity market volatility.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3>Stable Returns</h3>
                <p>Fixed interest payments and return of principal at maturity provide predictable income</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Lower Risk</h3>
                <p>Lower risk than equities, with government bonds offering sovereign guarantee</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </div>
                <h3>Portfolio Diversification</h3>
                <p>Add fixed income to your portfolio to reduce overall risk and volatility</p>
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
              <h3>Stable Returns</h3>
              <p>Fixed interest payments provide predictable income, with return of principal at maturity</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">02</div>
              <h3>Lower Risk</h3>
              <p>Lower risk than equities, with government bonds offering sovereign guarantee</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">03</div>
              <h3>Regular Income</h3>
              <p>Receive regular interest payments (quarterly/semi-annually/annually) as per bond terms</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">04</div>
              <h3>Tax Benefits</h3>
              <p>Tax-free bonds offer tax-free interest income, maximizing your returns</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">05</div>
              <h3>Portfolio Diversification</h3>
              <p>Add fixed income to your portfolio to reduce overall risk and volatility</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">06</div>
              <h3>Capital Preservation</h3>
              <p>Return of principal at maturity ensures capital preservation for conservative investors</p>
            </div>
          </div>
        </div>
      </section>

      <section className="life-final-cta">
        <div className="container final-cta-card">
          <div>
            <h2>Start Investing in Bonds Today</h2>
            <p>Build a stable, diversified portfolio with bonds. Our experts will help you choose the right bonds based on your risk profile, investment horizon, and income needs. From government bonds to tax-free bonds, we'll guide you through the best options.</p>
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

export default Bonds;

