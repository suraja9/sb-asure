import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import InvestmentForm from '../../../components/InvestmentForm/InvestmentForm';
import './RealEstate.css';

function RealEstate() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="investment-page real-estate-page">
      <Navbar />
      <InvestmentForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        investmentType="Real Estate Investment"
      />

      {/* Hero Section - Unique Real Estate Design */}
      <section className="real-estate-hero">
        <div className="real-estate-hero__backdrop">
          <div className="real-estate-hero__gradient"></div>
          <div className="real-estate-hero__blur real-estate-hero__blur--one"></div>
          <div className="real-estate-hero__blur real-estate-hero__blur--two"></div>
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
                  d="M 20 125 L 60 110 L 100 95 L 140 80 L 180 70 L 220 60 L 240 55 L 240 160 L 20 160 Z"
                />
                <path
                  className="chart-line"
                  d="M 20 125 L 60 110 L 100 95 L 140 80 L 180 70 L 220 60 L 240 55"
                />
                <circle cx="240" cy="55" r="4" fill="rgba(255,255,255,0.9)" />
              </svg>
            </div>
          </div>
        </div>

        <div className="real-estate-hero__grid">
          <div className="real-estate-hero__content">
            <div className="hero-eyebrow">
              <span>Property Investment</span>
              <span className="pill">Tangible Asset</span>
            </div>
            <h1>
              Invest in
              <span className="hero-gradient-text"> Real Estate</span>
              <br />
              Build Wealth with Property
            </h1>
            <p>
              Real estate investment offers the dual benefit of rental income and capital appreciation. 
              Invest in residential or commercial properties to build a tangible asset portfolio. With 
              property values historically appreciating over time and regular rental income, real estate 
              is a time-tested wealth-building strategy.
            </p>
            <div className="cta-row">
              <button className="btn-primary" onClick={() => setIsFormOpen(true)}>
                Explore Properties
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button className="btn-secondary">
                Calculate Returns
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-5m-3 5h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
            <div className="hero-feature-ribbon">
              <div>
                <h3>8-12%</h3>
                <p>Returns</p>
              </div>
              <div>
                <h3>Rental</h3>
                <p>Income</p>
              </div>
              <div>
                <h3>Capital</h3>
                <p>Appreciation</p>
              </div>
            </div>
          </div>

          <div className="real-estate-hero__visual">
            <div className="real-estate-dashboard">
              <div className="dashboard-header">
                <h3>Property Investment</h3>
                <div className="trend">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="12" height="12">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  <span>Growing</span>
                </div>
              </div>
              <div className="real-estate-value">
                <div className="label">Property Value</div>
                <div className="value">₹1.5Cr</div>
                <div className="return">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  Rental Yield: 4.5%
                </div>
              </div>
              <div className="fund-breakdown">
                <div className="fund-item rental">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Rental Income</div>
                    <div className="fund-item-type">Monthly Cash Flow</div>
                  </div>
                  <div className="fund-item-value">₹56K</div>
                </div>
                <div className="fund-item appreciation">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Capital Appreciation</div>
                    <div className="fund-item-type">Annual Growth</div>
                  </div>
                  <div className="fund-item-value">8%</div>
                </div>
                <div className="fund-item total">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Total Returns</div>
                    <div className="fund-item-type">Combined</div>
                  </div>
                  <div className="fund-item-value">12.5%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="life-feature-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Invest in Real Estate</h2>
            <p>Real estate offers tangible assets with dual income streams - rental income and capital appreciation - making it a powerful wealth-building tool</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                Real estate investment provides the dual benefit of regular rental income and long-term 
                capital appreciation. Property values have historically appreciated over time, and rental 
                income provides a steady cash flow. Real estate is a tangible asset that you can see, 
                touch, and use, providing a sense of security and control.
              </p>
              <p>
                You can invest in residential properties (apartments, houses) for rental income, commercial 
                properties (shops, offices) for higher yields, or land for capital appreciation. Real estate 
                also offers tax benefits through home loan deductions and can act as a hedge against inflation. 
                With proper research and location selection, real estate can be a highly rewarding investment.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Dual Income Streams</h3>
                <p>Earn regular rental income plus benefit from long-term capital appreciation</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <h3>Tangible Asset</h3>
                <p>Own a physical asset that you can see, touch, and use, providing security and control</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3>Inflation Hedge</h3>
                <p>Property values typically appreciate with inflation, protecting your purchasing power</p>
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
              <h3>Rental Income</h3>
              <p>Generate regular monthly rental income from residential or commercial properties</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">02</div>
              <h3>Capital Appreciation</h3>
              <p>Property values historically appreciate over time, building long-term wealth</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">03</div>
              <h3>Tangible Asset</h3>
              <p>Own a physical asset that provides security and can be used or leveraged</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">04</div>
              <h3>Tax Benefits</h3>
              <p>Claim deductions on home loan interest and principal repayment under various sections</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">05</div>
              <h3>Inflation Hedge</h3>
              <p>Property values typically rise with inflation, protecting your purchasing power</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">06</div>
              <h3>Portfolio Diversification</h3>
              <p>Add real estate to your portfolio to diversify beyond stocks and bonds</p>
            </div>
          </div>
        </div>
      </section>

      <section className="life-final-cta">
        <div className="container final-cta-card">
          <div>
            <h2>Start Your Real Estate Investment Journey</h2>
            <p>Build wealth with tangible assets. Our experts will help you identify the right properties, evaluate locations, negotiate deals, and maximize your returns through rental income and capital appreciation.</p>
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

export default RealEstate;

