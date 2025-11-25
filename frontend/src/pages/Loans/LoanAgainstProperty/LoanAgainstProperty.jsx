import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import LoanForm from '../../../components/LoanForm/LoanForm';
import './LoanAgainstProperty.css';

function LoanAgainstProperty() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="loan-page lap-loan-page">
      <Navbar />
      <LoanForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        loanType="Loan Against Property"
      />

      {/* Hero Section - Unique Design */}
      <section className="lap-loan-hero">
        <div className="lap-loan-hero__backdrop">
          <div className="lap-loan-hero__gradient"></div>
          <div className="lap-loan-hero__blur lap-loan-hero__blur--one"></div>
          <div className="lap-loan-hero__blur lap-loan-hero__blur--two"></div>
          <div className="loan-amount-visual">
            <div className="loan-amount-display">
              <div className="amount-label">Max Loan</div>
              <div className="amount-value">₹7Cr</div>
              <div className="amount-sub">Available</div>
            </div>
          </div>
        </div>

        <div className="lap-loan-hero__ticker">
          <div className="ticker-item">
            <span>₹7Cr</span>
            <p>Max Loan Amount</p>
          </div>
          <div className="ticker-item">
            <span>8.9%</span>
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

        <div className="lap-loan-hero__grid">
          <div className="lap-loan-hero__content">
            <div className="hero-eyebrow">
              <span>Property Finance</span>
              <span className="pill">Use Property, Keep Ownership</span>
              </div>
            <h1>
              Get Instant
              <span className="hero-gradient-text"> Loan Against Property</span>
              <br />
              Up to ₹7 Crores
              </h1>
            <p>
                Get instant liquidity by pledging your residential, commercial, or industrial property. Low interest
                rate loans with flexible repayment options and end-use freedom.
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
                <h3>₹7Cr</h3>
                <p>Max loan amount</p>
              </div>
              <div>
                <h3>15yrs</h3>
                <p>Max tenure</p>
              </div>
              <div>
                <h3>8.9%</h3>
                <p>Starting rate</p>
              </div>
            </div>
          </div>

          <div className="lap-loan-hero__visual">
            <div className="loan-card-stack">
              <div className="loan-card card-1">
                <div className="loan-card-header">
                  <h3>Loan Against Property</h3>
                  <span className="badge">Approved</span>
                </div>
                <div className="loan-amount-display-card">
                  <div className="label">Loan Amount</div>
                  <div className="amount">₹50,00,000</div>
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
                    End-use Freedom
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
            <h2>Loan Against Property - Flexible Funding</h2>
            <p>Secure a large loan amount at low interest without selling your property</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                Loan Against Property (LAP) enables you to use your idle property to raise funds for business, education,
                medical, or personal needs. Keep ownership while leveraging the property’s value.
              </p>
              <p>
                Enjoy speedy processing, high eligibility, balance transfer, and top-up options. We work with multiple
                lenders to get you the best rates and tenure based on your profile.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3>High Eligibility</h3>
                <p>Funding up to ₹7 crores with flexible documentation</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Flexible Repayment</h3>
                <p>Tenure from 3 to 15 years ensures comfortable EMIs</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3>Multipurpose Use</h3>
                <p>No end-use restriction; fund any personal or business expense</p>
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
              <h3>Quick Processing</h3>
              <p>Doorstep service and fast approval with minimal documentation</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">02</div>
              <h3>Lower Interest</h3>
              <p>Cheaper than personal loans or unsecured business loans</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">03</div>
              <h3>Top-Up Facility</h3>
              <p>Get additional funds without fresh mortgage process</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">04</div>
              <h3>Balance Transfer</h3>
              <p>Move existing LAP to lower rates and save EMIs</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">05</div>
              <h3>Flexible Tenure</h3>
              <p>Choose tenure that matches your cash flows</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">06</div>
              <h3>Property Retained</h3>
              <p>Continue using your property while raising funds</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="life-final-cta">
        <div className="container final-cta-card">
          <div>
            <h2>Need Large Funds Quickly?</h2>
            <p>Leverage your property with a customized LAP solution today. Get a customized loan designed for your unique situation, needs, and budget.</p>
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

export default LoanAgainstProperty;

