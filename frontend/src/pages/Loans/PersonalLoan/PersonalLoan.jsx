import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import LoanForm from '../../../components/LoanForm/LoanForm';
import './PersonalLoan.css';

function PersonalLoan() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="loan-page personal-loan-page">
      <Navbar />
      <LoanForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        loanType="Personal Loan"
      />

      {/* Hero Section - Unique Design */}
      <section className="personal-loan-hero">
        <div className="personal-loan-hero__backdrop">
          <div className="personal-loan-hero__gradient"></div>
          <div className="personal-loan-hero__blur personal-loan-hero__blur--one"></div>
          <div className="personal-loan-hero__blur personal-loan-hero__blur--two"></div>
          <div className="loan-amount-visual">
            <div className="loan-amount-display">
              <div className="amount-label">Max Loan</div>
              <div className="amount-value">₹40L</div>
              <div className="amount-sub">Available</div>
            </div>
          </div>
        </div>

        <div className="personal-loan-hero__ticker">
          <div className="ticker-item">
            <span>₹40L</span>
            <p>Max Loan Amount</p>
          </div>
          <div className="ticker-item">
            <span>10.5%</span>
            <p>Interest Rate</p>
          </div>
          <div className="ticker-item">
            <span>24hrs</span>
            <p>Quick Approval</p>
          </div>
          <div className="ticker-item">
            <span>100%</span>
            <p>Online Process</p>
          </div>
        </div>

        <div className="personal-loan-hero__grid">
          <div className="personal-loan-hero__content">
            <div className="hero-eyebrow">
              <span>Personal Finance</span>
              <span className="pill">Quick Approval</span>
            </div>
            <h1>
              Get Instant
              <span className="hero-gradient-text"> Personal Loan</span>
              <br />
              Up to ₹40 Lakhs
            </h1>
            <p>
              Fulfill your dreams with our personal loan that offers quick approval, flexible repayment options, 
              and competitive interest rates. No collateral required, minimal documentation. Perfect for weddings, 
              vacations, medical emergencies, or debt consolidation.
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
                <h3>₹40L</h3>
                <p>Max loan amount</p>
              </div>
              <div>
                <h3>24hrs</h3>
                <p>Quick approval</p>
              </div>
              <div>
                <h3>10.5%</h3>
                <p>Starting rate</p>
              </div>
            </div>
          </div>

          <div className="personal-loan-hero__visual">
            <div className="loan-card-stack">
              <div className="loan-card card-1">
                <div className="loan-card-header">
                  <h3>Personal Loan</h3>
                  <span className="badge">Approved</span>
                </div>
                <div className="loan-amount-display-card">
                  <div className="label">Loan Amount</div>
                  <div className="amount">₹5,00,000</div>
                  <div className="sub">5 Years Tenure</div>
                </div>
                <ul className="loan-features-list">
                  <li>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Quick Approval in 24hrs
                  </li>
                  <li>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    No Collateral Required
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
                    Minimal Documentation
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
            <h2>Why Personal Loan Matters</h2>
            <p>Personal loans aren't just about money—they're about turning your dreams into reality. Whether it's a wedding, vacation, medical emergency, or debt consolidation, we've got you covered.</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                A personal loan is an unsecured loan that you can use for any personal purpose without providing 
                collateral. Whether you need funds for a wedding, vacation, medical emergency, home renovation, 
                or debt consolidation, a personal loan offers quick access to funds with flexible repayment options.
              </p>
              <p>
                Our personal loans come with competitive interest rates starting from 10.5% per annum, 
                flexible tenure up to 5 years, and quick approval process. With minimal documentation and 
                no collateral requirement, getting a personal loan has never been easier.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3>Quick Processing</h3>
                <p>Get approved and disbursed within 24-48 hours</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3>No Collateral</h3>
                <p>Unsecured loan - no need to pledge any assets</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Flexible Repayment</h3>
                <p>Choose tenure from 1 to 5 years as per your convenience</p>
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
              <h3>Loan Amount</h3>
              <p>Get up to ₹40 lakhs based on your income and credit profile</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">02</div>
              <h3>Competitive Rates</h3>
              <p>Interest rates starting from 10.5% per annum</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">03</div>
              <h3>Quick Approval</h3>
              <p>Get approved within 24 hours with minimal documentation</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">04</div>
              <h3>Flexible Tenure</h3>
              <p>Repay over 1 to 5 years as per your convenience</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">05</div>
              <h3>No Prepayment Charges</h3>
              <p>Prepay your loan anytime without any charges</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">06</div>
              <h3>Online Application</h3>
              <p>Apply from the comfort of your home with our online process</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="life-final-cta">
        <div className="container final-cta-card">
          <div>
            <h2>Start Your Personal Loan Journey Today</h2>
            <p>Every day you wait is a day your dreams are on hold. Get a customized personal loan designed for your unique situation, needs, and budget. Our advisors will help you calculate the right loan amount and choose the perfect repayment plan.</p>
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

export default PersonalLoan;


