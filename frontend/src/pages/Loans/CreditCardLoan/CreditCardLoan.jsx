import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import LoanForm from '../../../components/LoanForm/LoanForm';
import './CreditCardLoan.css';

function CreditCardLoan() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="loan-page credit-card-loan-page">
      <Navbar />
      <LoanForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        loanType="Credit Card Loan"
      />

      {/* Hero Section - Unique Design */}
      <section className="credit-card-loan-hero">
        <div className="credit-card-loan-hero__backdrop">
          <div className="credit-card-loan-hero__gradient"></div>
          <div className="credit-card-loan-hero__blur credit-card-loan-hero__blur--one"></div>
          <div className="credit-card-loan-hero__blur credit-card-loan-hero__blur--two"></div>
          <div className="loan-amount-visual">
            <div className="loan-amount-display">
              <div className="amount-label">Max Loan</div>
              <div className="amount-value">100%</div>
              <div className="amount-sub">Credit Limit</div>
            </div>
          </div>
        </div>

        <div className="credit-card-loan-hero__ticker">
          <div className="ticker-item">
            <span>24hrs</span>
            <p>Instant Disbursal</p>
          </div>
          <div className="ticker-item">
            <span>11%</span>
            <p>Interest Rate</p>
          </div>
          <div className="ticker-item">
            <span>5yrs</span>
            <p>Max Tenure</p>
          </div>
          <div className="ticker-item">
            <span>100%</span>
            <p>Online Process</p>
          </div>
        </div>

        <div className="credit-card-loan-hero__grid">
          <div className="credit-card-loan-hero__content">
            <div className="hero-eyebrow">
              <span>Credit Card Finance</span>
              <span className="pill">Convert Limit to Cash</span>
            </div>
            <h1>
              Get Instant
              <span className="hero-gradient-text"> Credit Card Loan</span>
              <br />
              Up to 100% of Limit
            </h1>
            <p>
              Convert your existing credit card limit into an easy personal loan. Enjoy lower interest rates, longer
              tenure, and funds credited within 24 hours.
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
                <h3>100%</h3>
                <p>Of credit limit</p>
              </div>
              <div>
                <h3>24hrs</h3>
                <p>Instant disbursal</p>
              </div>
              <div>
                <h3>11%</h3>
                <p>Starting rate</p>
              </div>
            </div>
          </div>

          <div className="credit-card-loan-hero__visual">
            <div className="loan-card-stack">
              <div className="loan-card card-1">
                <div className="loan-card-header">
                  <h3>Credit Card Loan</h3>
                  <span className="badge">Approved</span>
                </div>
                <div className="loan-amount-display-card">
                  <div className="label">Loan Amount</div>
                  <div className="amount">₹2,00,000</div>
                  <div className="sub">5 Years Tenure</div>
                </div>
                <ul className="loan-features-list">
                  <li>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Instant Disbursal in 24hrs
                  </li>
                  <li>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    No Documentation Required
                  </li>
                  <li>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Flexible EMI Options
                  </li>
                  <li>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Lower Interest Rates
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
            <h2>Turn Credit Limit into Easy Loan</h2>
            <p>Get fast funds without paperwork using your existing card limit</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                Credit card loans convert your unused credit limit into a fixed-term loan at lower rates than revolving
                interest. Perfect for emergencies, big purchases, travel, or debt consolidation.
              </p>
              <p>
                We work with leading issuers to provide pre-approved and customized offers with zero documentation,
                digital KYC, and flexible EMI plans ranging from 6 to 60 months.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a5 5 0 00-10 0v2M5 9h14l1 11H4L5 9z" />
                  </svg>
                </div>
                <h3>No Documentation</h3>
                <p>Pre-approved offers based on your existing card</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3>Instant Disbursal</h3>
                <p>Funds credited within hours to your bank account</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Flexible EMIs</h3>
                <p>Choose repayment tenure that suits your budget</p>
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
              <h3>No Documentation</h3>
              <p>No income proof required if you already hold the card</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">02</div>
              <h3>Low Processing Fee</h3>
              <p>Minimal charges compared to personal loans</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">03</div>
              <h3>Flexible Tenure</h3>
              <p>Repay between 6 and 60 months</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">04</div>
              <h3>Convenient EMIs</h3>
              <p>EMIs added to monthly card statement for easy tracking</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">05</div>
              <h3>Preserve Credit Score</h3>
              <p>Timely EMI payments improve your credit history</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">06</div>
              <h3>Top-Up Eligible</h3>
              <p>Increase loan amount as you repay EMIs</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="life-final-cta">
        <div className="container final-cta-card">
          <div>
            <h2>Need Fast Cash Using Your Card?</h2>
            <p>Share your details and we'll unlock the best credit card loan offers. Get a customized loan designed for your unique situation, needs, and budget.</p>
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

export default CreditCardLoan;

