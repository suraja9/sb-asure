import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import InvestmentForm from '../../../components/InvestmentForm/InvestmentForm';
import './PreIPO.css';

function PreIPO() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="investment-page pre-ipo-page">
      <Navbar />
      <InvestmentForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        investmentType="Pre-IPO Shares"
      />

      {/* Hero Section - Unique Pre-IPO Exclusive Design */}
      <section className="pre-ipo-hero">
        <div className="pre-ipo-hero__backdrop">
          <div className="pre-ipo-hero__gradient"></div>
          <div className="pre-ipo-hero__blur pre-ipo-hero__blur--one"></div>
          <div className="pre-ipo-hero__blur pre-ipo-hero__blur--two"></div>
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
                  d="M 20 145 L 60 120 L 100 95 L 140 70 L 180 55 L 220 45 L 240 40 L 240 160 L 20 160 Z"
                />
                <path
                  className="chart-line"
                  d="M 20 145 L 60 120 L 100 95 L 140 70 L 180 55 L 220 45 L 240 40"
                />
                <circle cx="240" cy="40" r="4" fill="rgba(255,255,255,0.9)" />
              </svg>
            </div>
          </div>
        </div>

        <div className="pre-ipo-hero__grid">
          <div className="pre-ipo-hero__content">
            <div className="hero-eyebrow">
              <span>Private Market</span>
              <span className="pill">Pre-IPO Access</span>
            </div>
            <h1>
              Invest in
              <span className="hero-gradient-text"> Pre-IPO Shares</span>
              <br />
              Before Companies Go Public
            </h1>
            <p>
              Pre-IPO investments allow you to invest in companies before they go public, often at significant 
              discounts (25-50%) to the expected IPO price. This exclusive opportunity is available to qualified 
              investors and offers the potential for substantial returns when the company eventually goes public 
              or gets acquired.
            </p>
            <div className="cta-row">
              <button className="btn-primary" onClick={() => setIsFormOpen(true)}>
                Explore Pre-IPO
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button className="btn-secondary">
                Check Eligibility
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
            </div>
            <div className="hero-feature-ribbon">
              <div>
                <h3>25-50%</h3>
                <p>Discount</p>
              </div>
              <div>
                <h3>High Growth</h3>
                <p>Potential</p>
              </div>
              <div>
                <h3>₹10L+</h3>
                <p>Min investment</p>
              </div>
            </div>
          </div>

          <div className="pre-ipo-hero__visual">
            <div className="pre-ipo-dashboard">
              <div className="dashboard-header">
                <h3>Pre-IPO Investment</h3>
                <div className="trend">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="12" height="12">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  <span>Exclusive</span>
                </div>
              </div>
              <div className="pre-ipo-value">
                <div className="label">Investment Amount</div>
                <div className="value">₹25,00,000</div>
                <div className="return">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  Discount: 35%
                </div>
              </div>
              <div className="fund-breakdown">
                <div className="fund-item pre-ipo">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Pre-IPO Price</div>
                    <div className="fund-item-type">Private Round</div>
                  </div>
                  <div className="fund-item-value">₹150</div>
                </div>
                <div className="fund-item expected">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Expected IPO</div>
                    <div className="fund-item-type">Public Listing</div>
                  </div>
                  <div className="fund-item-value">₹230</div>
                </div>
                <div className="fund-item potential">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Potential Gain</div>
                    <div className="fund-item-type">At IPO</div>
                  </div>
                  <div className="fund-item-value">+53%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="life-feature-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Invest in Pre-IPO Shares</h2>
            <p>Pre-IPO investments offer exclusive access to high-growth companies before they go public, often at significant discounts with potential for substantial returns</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                Pre-IPO investments allow you to invest in private companies before their Initial Public Offering. 
                These opportunities are typically available to qualified investors (HNIs) and offer shares at 
                a discount to the expected IPO price. This can result in significant gains when the company 
                eventually goes public or gets acquired.
              </p>
              <p>
                Pre-IPO investments are suitable for investors with a high-risk appetite and the ability to 
                invest substantial amounts (typically ₹10 lakhs and above). These investments are illiquid 
                until the company goes public, but offer the potential for substantial returns. Our team 
                provides access to carefully vetted Pre-IPO opportunities from high-growth companies.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3>Significant Discounts</h3>
                <p>Invest at 25-50% discount to expected IPO price, maximizing potential returns</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>High Growth Potential</h3>
                <p>Access to high-growth companies before they become publicly traded</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3>Exclusive Access</h3>
                <p>Opportunities available only to qualified investors with substantial investment capacity</p>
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
              <h3>Significant Discounts</h3>
              <p>Invest at 25-50% discount to expected IPO price, maximizing your potential returns</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">02</div>
              <h3>High Growth Potential</h3>
              <p>Access to high-growth companies before they become publicly traded on stock exchanges</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">03</div>
              <h3>Exclusive Opportunities</h3>
              <p>Access to carefully vetted Pre-IPO opportunities from promising private companies</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">04</div>
              <h3>IPO Exit Potential</h3>
              <p>Potential for substantial gains when the company goes public or gets acquired</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">05</div>
              <h3>Portfolio Diversification</h3>
              <p>Add private market exposure to your portfolio, diversifying beyond public markets</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">06</div>
              <h3>Expert Curation</h3>
              <p>Our team carefully vets and selects high-quality Pre-IPO opportunities for investors</p>
            </div>
          </div>
        </div>
      </section>

      <section className="life-final-cta">
        <div className="container final-cta-card">
          <div>
            <h2>Explore Pre-IPO Investment Opportunities</h2>
            <p>Get exclusive access to Pre-IPO investments in high-growth companies. Our team will help you evaluate opportunities, understand risks, and invest in carefully vetted private companies before they go public.</p>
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

export default PreIPO;

