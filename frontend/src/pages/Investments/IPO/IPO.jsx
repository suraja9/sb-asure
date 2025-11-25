import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import InvestmentForm from '../../../components/InvestmentForm/InvestmentForm';
import './IPO.css';

function IPO() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="investment-page ipo-page">
      <Navbar />
      <InvestmentForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        investmentType="IPO"
      />

      {/* Hero Section - Unique IPO Growth Design */}
      <section className="ipo-hero">
        <div className="ipo-hero__backdrop">
          <div className="ipo-hero__gradient"></div>
          <div className="ipo-hero__blur ipo-hero__blur--one"></div>
          <div className="ipo-hero__blur ipo-hero__blur--two"></div>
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
                  d="M 20 140 L 60 110 L 100 85 L 140 65 L 180 50 L 220 40 L 240 35 L 240 160 L 20 160 Z"
                />
                <path
                  className="chart-line"
                  d="M 20 140 L 60 110 L 100 85 L 140 65 L 180 50 L 220 40 L 240 35"
                />
                <circle cx="240" cy="35" r="4" fill="rgba(255,255,255,0.9)" />
              </svg>
            </div>
          </div>
        </div>

        <div className="ipo-hero__grid">
          <div className="ipo-hero__content">
            <div className="hero-eyebrow">
              <span>Primary Market</span>
              <span className="pill">New Listings</span>
            </div>
            <h1>
              Invest in
              <span className="hero-gradient-text"> Initial Public Offerings</span>
              <br />
              Get Stocks at Issue Price
            </h1>
            <p>
              IPO (Initial Public Offering) is your opportunity to invest in companies when they go public 
              for the first time. Get shares at the issue price before they list on stock exchanges, potentially 
              benefiting from listing gains and long-term growth. Apply online with minimal documentation and 
              start from just ₹14,000.
            </p>
            <div className="cta-row">
              <button className="btn-primary" onClick={() => setIsFormOpen(true)}>
                Apply for IPO
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button className="btn-secondary">
                View Upcoming IPOs
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
            <div className="hero-feature-ribbon">
              <div>
                <h3>₹14K</h3>
                <p>Min investment</p>
              </div>
              <div>
                <h3>3 Days</h3>
                <p>Application window</p>
              </div>
              <div>
                <h3>15-20%</h3>
                <p>Listing gains</p>
              </div>
            </div>
          </div>

          <div className="ipo-hero__visual">
            <div className="ipo-dashboard">
              <div className="dashboard-header">
                <h3>IPO Application</h3>
                <div className="trend">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="12" height="12">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  <span>Active</span>
                </div>
              </div>
              <div className="ipo-value">
                <div className="label">Issue Price</div>
                <div className="value">₹250</div>
                <div className="return">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  Lot Size: 56 shares
                </div>
              </div>
              <div className="fund-breakdown">
                <div className="fund-item retail">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Retail Category</div>
                    <div className="fund-item-type">Up to ₹2L</div>
                  </div>
                  <div className="fund-item-value">1 Lot</div>
                </div>
                <div className="fund-item hni">
                  <div className="fund-item-info">
                    <div className="fund-item-name">HNI Category</div>
                    <div className="fund-item-type">Above ₹2L</div>
                  </div>
                  <div className="fund-item-value">2+ Lots</div>
                </div>
                <div className="fund-item listing">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Listing Gains</div>
                    <div className="fund-item-type">Potential Upside</div>
                  </div>
                  <div className="fund-item-value">15-20%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="life-feature-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Invest in IPOs</h2>
            <p>IPOs offer the opportunity to invest in companies at their issue price, potentially benefiting from listing gains and long-term growth as the company matures</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                Investing in IPOs allows you to become a shareholder of a company from day one of its public 
                listing. You get shares at the issue price, which is often lower than the listing price, 
                potentially offering immediate listing gains. IPOs also provide an opportunity to invest in 
                growing companies early in their public journey.
              </p>
              <p>
                With the ASBA (Applications Supported by Blocked Amount) facility, your money remains in 
                your bank account until shares are allotted. If not allotted, the money is automatically 
                unblocked. The minimum investment is typically ₹14,000-₹15,000 for one lot, making it 
                accessible to retail investors.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3>Listing Gains</h3>
                <p>Potential for immediate gains when the stock lists at a premium to issue price</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Issue Price Advantage</h3>
                <p>Get shares at the issue price, often lower than the listing price on stock exchanges</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>ASBA Facility</h3>
                <p>Money stays in your account until allotment, with automatic unblocking if not allotted</p>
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
              <h3>Issue Price Advantage</h3>
              <p>Get shares at the IPO issue price, often lower than the listing price on stock exchanges</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">02</div>
              <h3>Listing Gains Potential</h3>
              <p>Potential for immediate gains when stocks list at a premium to the issue price</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">03</div>
              <h3>Early Entry</h3>
              <p>Invest in growing companies from day one of their public listing journey</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">04</div>
              <h3>ASBA Facility</h3>
              <p>Money remains in your bank account until allotment, with automatic unblocking if not allotted</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">05</div>
              <h3>Low Entry Barrier</h3>
              <p>Start with minimum investment of ₹14,000-₹15,000 for one lot in most IPOs</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">06</div>
              <h3>Online Application</h3>
              <p>Apply for IPOs online through your demat account with minimal documentation</p>
            </div>
          </div>
        </div>
      </section>

      <section className="life-final-cta">
        <div className="container final-cta-card">
          <div>
            <h2>Start Investing in IPOs Today</h2>
            <p>Don't miss out on the next big IPO. Get expert guidance on upcoming IPOs, company analysis, and application support. Our team will help you identify the best IPO opportunities and apply successfully.</p>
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

export default IPO;

