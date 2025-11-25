import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import LoanForm from '../../../components/LoanForm/LoanForm';
import './HousingLoan.css';

function HousingLoan() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="loan-page housing-loan-page">
      <Navbar />
      <LoanForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        loanType="Housing Loan"
      />

      {/* Hero Section - Unique Design */}
      <section className="housing-loan-hero">
        <div className="housing-loan-hero__backdrop">
          <div className="housing-loan-hero__gradient"></div>
          <div className="housing-loan-hero__blur housing-loan-hero__blur--one"></div>
          <div className="housing-loan-hero__blur housing-loan-hero__blur--two"></div>
          <div className="loan-amount-visual">
            <div className="loan-amount-display">
              <div className="amount-label">Max Loan</div>
              <div className="amount-value">₹5Cr</div>
              <div className="amount-sub">Available</div>
            </div>
          </div>
        </div>

        <div className="housing-loan-hero__ticker">
          <div className="ticker-item">
            <span>₹5Cr</span>
            <p>Max Loan Amount</p>
          </div>
          <div className="ticker-item">
            <span>8.5%</span>
            <p>Interest Rate</p>
          </div>
          <div className="ticker-item">
            <span>30yrs</span>
            <p>Max Tenure</p>
          </div>
          <div className="ticker-item">
            <span>100%</span>
            <p>Online Process</p>
          </div>
        </div>

        <div className="housing-loan-hero__grid">
          <div className="housing-loan-hero__content">
            <div className="hero-eyebrow">
              <span>Home Ownership</span>
              <span className="pill">Dream Home</span>
            </div>
            <h1>
              Get Your
              <span className="hero-gradient-text"> Housing Loan</span>
              <br />
              Up to ₹5 Crores
            </h1>
            <p>
              Turn your dream of owning a home into reality with our housing loan. Competitive interest rates, 
              flexible tenure up to 30 years, and special benefits for first-time homebuyers. Get up to 90% 
              of property value with tax benefits up to ₹2 lakhs annually.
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
                <h3>₹5Cr</h3>
                <p>Max loan amount</p>
              </div>
              <div>
                <h3>30yrs</h3>
                <p>Max tenure</p>
              </div>
              <div>
                <h3>8.5%</h3>
                <p>Starting rate</p>
              </div>
            </div>
          </div>

          <div className="housing-loan-hero__visual">
            <div className="loan-card-stack">
              <div className="loan-card card-1">
                <div className="loan-card-header">
                  <h3>Housing Loan</h3>
                  <span className="badge">Approved</span>
                </div>
                <div className="loan-amount-display-card">
                  <div className="label">Loan Amount</div>
                  <div className="amount">₹50,00,000</div>
                  <div className="sub">30 Years Tenure</div>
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
                    Tax Benefits Available
                  </li>
                  <li>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Long Tenure Options
                  </li>
                  <li>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Flexible Repayment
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
            <h2>Why Housing Loan Matters</h2>
            <p>Housing loans aren't just about money—they're about turning your dream of homeownership into reality. Whether it's buying, constructing, or renovating, we've got you covered.</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                A housing loan helps you realize your dream of owning a home. Whether you're buying a new property, 
                constructing a house, or renovating your existing home, our housing loans offer flexible repayment 
                options and competitive interest rates.
              </p>
              <p>
                Our housing loans provide up to 90% of the property value, interest rates starting from 8.5% per annum, 
                and flexible tenure up to 30 years. Additionally, you can avail tax benefits under Section 24(b) and 
                Section 80C of the Income Tax Act, saving up to ₹2 lakhs annually.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <h3>High Loan Amount</h3>
                <p>Get up to 90% of property value, maximum ₹5 crores</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Tax Benefits</h3>
                <p>Save up to ₹2 lakhs annually on taxes</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Long Tenure</h3>
                <p>Repay over 5 to 30 years as per your convenience</p>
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
              <h3>High Loan-to-Value</h3>
              <p>Get up to 90% of property value as loan amount</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">02</div>
              <h3>Competitive Rates</h3>
              <p>Interest rates starting from 8.5% per annum</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">03</div>
              <h3>Tax Deductions</h3>
              <p>Save up to ₹2 lakhs annually under Section 24(b) and 80C</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">04</div>
              <h3>Flexible Repayment</h3>
              <p>Choose tenure from 5 to 30 years</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">05</div>
              <h3>Balance Transfer</h3>
              <p>Transfer your existing loan at lower interest rates</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">06</div>
              <h3>Top-up Loan</h3>
              <p>Get additional funds for renovation or other needs</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="life-final-cta">
        <div className="container final-cta-card">
          <div>
            <h2>Start Your Home Ownership Journey Today</h2>
            <p>Every day you wait is a day your dream home is on hold. Get a customized housing loan designed for your unique situation, needs, and budget. Our advisors will help you calculate the right loan amount and choose the perfect repayment plan.</p>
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

export default HousingLoan;

