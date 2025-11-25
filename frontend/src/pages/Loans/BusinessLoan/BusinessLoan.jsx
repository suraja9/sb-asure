import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import LoanForm from '../../../components/LoanForm/LoanForm';
import './BusinessLoan.css';

function BusinessLoan() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="loan-page business-loan-page">
      <Navbar />
      <LoanForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        loanType="Business Loan"
      />

      {/* Hero Section - Unique Design */}
      <section className="business-loan-hero">
        <div className="business-loan-hero__backdrop">
          <div className="business-loan-hero__gradient"></div>
          <div className="business-loan-hero__blur business-loan-hero__blur--one"></div>
          <div className="business-loan-hero__blur business-loan-hero__blur--two"></div>
          <div className="loan-amount-visual">
            <div className="loan-amount-display">
              <div className="amount-label">Max Loan</div>
              <div className="amount-value">₹50Cr</div>
              <div className="amount-sub">Available</div>
            </div>
          </div>
        </div>

        <div className="business-loan-hero__ticker">
          <div className="ticker-item">
            <span>₹50Cr</span>
            <p>Max Loan Amount</p>
          </div>
          <div className="ticker-item">
            <span>9.5%</span>
            <p>Interest Rate</p>
          </div>
          <div className="ticker-item">
            <span>48hrs</span>
            <p>Quick Approval</p>
          </div>
          <div className="ticker-item">
            <span>100%</span>
            <p>Online Process</p>
          </div>
        </div>

        <div className="business-loan-hero__grid">
          <div className="business-loan-hero__content">
            <div className="hero-eyebrow">
              <span>Business Finance</span>
              <span className="pill">Grow Your Business</span>
            </div>
            <h1>
              Fuel Your
              <span className="hero-gradient-text"> Business Growth</span>
              <br />
              Up to ₹50 Crores
            </h1>
            <p>
              Get the capital you need to expand, invest, or manage cash flow. Our business loans offer 
              competitive rates, flexible repayment, and quick approval to help your business thrive. Whether 
              you're a startup or an established business, we have solutions designed for your unique needs.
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
                <h3>₹50Cr</h3>
                <p>Max loan amount</p>
              </div>
              <div>
                <h3>48hrs</h3>
                <p>Quick approval</p>
              </div>
              <div>
                <h3>9.5%</h3>
                <p>Starting rate</p>
              </div>
            </div>
          </div>

          <div className="business-loan-hero__visual">
            <div className="loan-card-stack">
              <div className="loan-card card-1">
                <div className="loan-card-header">
                  <h3>Business Loan</h3>
                  <span className="badge">Approved</span>
                </div>
                <div className="loan-amount-display-card">
                  <div className="label">Loan Amount</div>
                  <div className="amount">₹1,00,00,000</div>
                  <div className="sub">10 Years Tenure</div>
                </div>
                <ul className="loan-features-list">
                  <li>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Quick Approval in 48hrs
                  </li>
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
                    Growth Capital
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
            <h2>Why Business Loan Matters</h2>
            <p>Business loans aren't just about capital—they're about turning your vision into reality. Whether it's expansion, equipment, or working capital, we've got you covered.</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                A business loan provides the capital needed to grow your business, manage cash flow, purchase equipment, 
                expand operations, or invest in new opportunities. Whether you're a startup or an established business, 
                our flexible loan solutions are designed to meet your unique needs.
              </p>
              <p>
                Our business loans offer competitive interest rates starting from 9.5% per annum, flexible repayment 
                tenures up to 10 years, and loan amounts up to ₹50 crores. With quick approval and minimal documentation, 
                you can focus on growing your business while we handle the financing.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3>Quick Approval</h3>
                <p>Get approved within 48-72 hours with streamlined process</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>High Loan Amount</h3>
                <p>Get up to ₹50 crores based on your business profile</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Flexible Tenure</h3>
                <p>Repay over 1 to 10 years as per your cash flow</p>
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
              <h3>Working Capital</h3>
              <p>Manage day-to-day operations and cash flow efficiently</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">02</div>
              <h3>Business Expansion</h3>
              <p>Fund your expansion plans and new market entry</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">03</div>
              <h3>Equipment Purchase</h3>
              <p>Buy machinery and equipment to enhance productivity</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">04</div>
              <h3>Competitive Rates</h3>
              <p>Interest rates starting from 9.5% per annum</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">05</div>
              <h3>No Hidden Charges</h3>
              <p>Transparent fee structure with no hidden costs</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">06</div>
              <h3>Expert Support</h3>
              <p>Dedicated relationship manager for your business</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="life-final-cta">
        <div className="container final-cta-card">
          <div>
            <h2>Start Growing Your Business Today</h2>
            <p>Every day you wait is a day your business could be growing. Get a customized business loan designed for your unique situation, needs, and growth plans. Our advisors will help you calculate the right loan amount and choose the perfect repayment plan.</p>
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

export default BusinessLoan;


