import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import LoanForm from '../../../components/LoanForm/LoanForm';
import './MortgageLoan.css';

function MortgageLoan() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="loan-page mortgage-loan-page">
      <Navbar />
      <LoanForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        loanType="Mortgage Loan"
      />

      {/* Hero Section - Unique Design */}
      <section className="mortgage-loan-hero">
        <div className="mortgage-loan-hero__backdrop">
          <div className="mortgage-loan-hero__gradient"></div>
          <div className="mortgage-loan-hero__blur mortgage-loan-hero__blur--one"></div>
          <div className="mortgage-loan-hero__blur mortgage-loan-hero__blur--two"></div>
          <div className="loan-amount-visual">
            <div className="loan-amount-display">
              <div className="amount-label">Max Loan</div>
              <div className="amount-value">₹10Cr</div>
              <div className="amount-sub">Available</div>
            </div>
          </div>
        </div>

        <div className="mortgage-loan-hero__ticker">
          <div className="ticker-item">
            <span>₹10Cr</span>
            <p>Max Loan Amount</p>
          </div>
          <div className="ticker-item">
            <span>9%</span>
            <p>Interest Rate</p>
          </div>
          <div className="ticker-item">
            <span>15yrs</span>
            <p>Max Tenure</p>
          </div>
          <div className="ticker-item">
            <span>100%</span>
            <p>Online Process</p>
          </div>
        </div>

        <div className="mortgage-loan-hero__grid">
          <div className="mortgage-loan-hero__content">
            <div className="hero-eyebrow">
              <span>Mortgage Finance</span>
              <span className="pill">Unlock Property Value</span>
            </div>
            <h1>
              Get Instant
              <span className="hero-gradient-text"> Mortgage Loan</span>
              <br />
              Up to ₹10 Crores
            </h1>
            <p>
              Raise capital for business expansion, debt consolidation, or personal needs by leveraging your residential
              or commercial property. Enjoy longer tenure and lower EMIs.
            </p>
            <div className="cta-row">
              <button className="btn-primary" onClick={() => setIsFormOpen(true)}>
                Get Your Quote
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
                <h3>₹10Cr</h3>
                <p>Max loan amount</p>
              </div>
              <div>
                <h3>15yrs</h3>
                <p>Max tenure</p>
              </div>
              <div>
                <h3>9%</h3>
                <p>Starting rate</p>
              </div>
            </div>
          </div>

          <div className="mortgage-loan-hero__visual">
            <div className="loan-card-stack">
              <div className="loan-card card-1">
                <div className="loan-card-header">
                  <h3>Mortgage Loan</h3>
                  <span className="badge">Approved</span>
                </div>
                <div className="loan-amount-display-card">
                  <div className="label">Loan Amount</div>
                  <div className="amount">₹1,00,00,000</div>
                  <div className="sub">15 Years Tenure</div>
                </div>
                <ul className="loan-features-list">
                  <li>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    High Loan Amount
                  </li>
                  <li>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Flexible Repayment
                  </li>
                  <li>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Quick Disbursal
                  </li>
                  <li>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Keep Property Ownership
                  </li>
                </ul>
              </div>
              <div className="loan-card card-2"></div>
              <div className="loan-card card-3"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="life-feature-section">
        <div className="container">
          <div className="section-header">
            <h2>Mortgage Loan - Capital for Every Need</h2>
            <p>Use the equity locked in your property to fund business, education, medical needs, or debt consolidation</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                A mortgage loan (loan against property) lets you raise funds by mortgaging your residential or commercial
                property while retaining ownership. Use the money for business expansion, working capital, education,
                weddings, or any personal requirement.
              </p>
              <p>
                We offer mortgage loans with funding up to ₹10 crores, hassle-free documentation, balance transfer
                facility, and top-up options. Enjoy lower EMIs with tenure up to 15 years and attractive interest rates
                starting from 9% per annum.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3>High Loan Amount</h3>
                <p>Get up to ₹10 crores depending on property value and profile</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Flexible Tenure</h3>
                <p>Repay comfortably over 5 to 15 years</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3>Multipurpose Use</h3>
                <p>Utilize funds for business, education, medical or personal needs</p>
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
              <h3>High Funding</h3>
              <p>Avail up to 70% of market value of your property</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">02</div>
              <h3>Lower EMIs</h3>
              <p>Extended tenure keeps your monthly outgo comfortable</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">03</div>
              <h3>Balance Transfer</h3>
              <p>Switch existing mortgage for better rates and additional funds</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">04</div>
              <h3>Quick Disbursal</h3>
              <p>Fast approval and disbursal within 72 hours*</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">05</div>
              <h3>Top-up Loans</h3>
              <p>Access extra funds without fresh documentation</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">06</div>
              <h3>Transparent Charges</h3>
              <p>No hidden fees; clear processing and foreclosure policy</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="life-final-cta">
        <div className="container final-cta-card">
          <div>
            <h2>Need Funds Without Selling Your Property?</h2>
            <p>Apply for a mortgage loan and unlock the true potential of your property today. Get a customized loan designed for your unique situation, needs, and budget.</p>
          </div>
          <button className="btn-primary" onClick={() => setIsFormOpen(true)}>
            Get Your Free Quote Now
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

export default MortgageLoan;

