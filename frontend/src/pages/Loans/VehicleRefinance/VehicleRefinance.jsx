import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import LoanForm from '../../../components/LoanForm/LoanForm';
import '../LoanCommon.css';

function VehicleRefinance() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="loan-page vehicle-refinance-page">
      <Navbar />
      <LoanForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        loanType="Vehicle Re-Finance"
      />

      <section className="loan-hero vehicle-refinance-hero">
        <div className="hero-background-overlay"></div>
        <div className="hero-pattern"></div>
        <div className="hero-container">
          <div className="hero-content-wrapper">
            <div className="hero-left">
              <div className="hero-badge">
                <span className="badge-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582M20 20v-5h-.581M9 19h6M9 5h6M5 9a7 7 0 0014 0" />
                  </svg>
                </span>
                <span>Reduce Existing EMIs</span>
              </div>
              <h1 className="hero-title">
                <span className="title-line-1">Refinance Your</span>
                <span className="title-line-2 gradient-text">Vehicle Loan</span>
                <span className="title-line-3">Save up to 40% EMI</span>
              </h1>
              <p className="hero-subtitle">
                Transfer your current vehicle loan to a lower interest rate or extend tenure to free up cash flow. Ideal
                for individual vehicle owners and fleet operators.
              </p>
              <div className="hero-features">
                <div className="hero-feature-item">
                  <div className="feature-check">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Reduce EMIs by up to 40%</span>
                </div>
                <div className="hero-feature-item">
                  <div className="feature-check">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Top-up Loan Facility</span>
                </div>
                <div className="hero-feature-item">
                  <div className="feature-check">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Tenure up to 6 Years</span>
                </div>
              </div>
              <div className="hero-actions">
                <button className="hero-cta-btn primary" onClick={() => setIsFormOpen(true)}>
                  <span>Start Refinance</span>
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
                <button className="hero-cta-btn secondary">
                  <span>Compare Rates</span>
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </button>
              </div>
              <div className="hero-stats">
                <div className="stat-item">
                  <div className="stat-number">40%</div>
                  <div className="stat-label">Potential EMI Savings</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">6yrs</div>
                  <div className="stat-label">Max Tenure</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">24hrs</div>
                  <div className="stat-label">Approval Time</div>
                </div>
              </div>
            </div>
            <div className="hero-right">
              <div className="hero-visual">
                <div className="visual-card card-1">
                  <div className="card-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582M20 20v-5h-.581M9 19h6M9 5h6M5 9a7 7 0 0014 0" />
                    </svg>
                  </div>
                  <div className="card-content">
                    <h3>Lower Rate</h3>
                    <p>Switch & save big</p>
                  </div>
                </div>
                <div className="visual-card card-2">
                  <div className="card-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="card-content">
                    <h3>Top-up Funds</h3>
                    <p>For service or upgrade</p>
                  </div>
                </div>
                <div className="visual-card card-3">
                  <div className="card-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="card-content">
                    <h3>Flexible EMIs</h3>
                    <p>Match business cashflow</p>
                  </div>
                </div>
                <div className="hero-main-icon">
                  <div className="icon-glow"></div>
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582M20 20v-5h-.581M9 19h6M9 5h6M5 9a7 7 0 0014 0" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      <section className="loan-about">
        <div className="container">
          <div className="section-header">
            <h2>Vehicle Refinance - Optimize Your Loan</h2>
            <p>Lower your EMI burden or unlock cash against your existing vehicle</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                Vehicle refinance lets you transfer your ongoing auto loan to a lender offering better interest rates or
                longer tenure, resulting in lower EMIs. It’s also an ideal way to raise additional funds.
              </p>
              <p>
                We analyze your current loan, vehicle valuation, repayment history, and present multiple offers so you
                can choose the optimal refinance structure with zero hassles.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582M20 20v-5h-.581M9 19h6M9 5h6M5 9a7 7 0 0014 0" />
                  </svg>
                </div>
                <h3>Better Rates</h3>
                <p>Switch to lower interest and save on EMIs</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3>Additional Funding</h3>
                <p>Get top-up loan for business, maintenance, or upgrades</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
                <h3>Extended Tenure</h3>
                <p>Stretch repayment up to 6 years to ease cash flow</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="loan-benefits">
        <div className="container">
          <h2 className="section-title">Key Benefits</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <div className="benefit-number">01</div>
              <h3>Instant Savings</h3>
              <p>Lower interest reduces EMI immediately</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-number">02</div>
              <h3>Top-Up Option</h3>
              <p>Access extra cash without selling asset</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-number">03</div>
              <h3>No Hidden Charges</h3>
              <p>Transparent processing and foreclosure policy</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-number">04</div>
              <h3>All Vehicle Types</h3>
              <p>Cars, bikes, CVs, tractors, construction vehicles</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-number">05</div>
              <h3>Digital Process</h3>
              <p>Document pickup and e-sign based processing</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-number">06</div>
              <h3>Credit Score Boost</h3>
              <p>Lower EMIs reduce risk of missed payments</p>
            </div>
          </div>
        </div>
      </section>

      <section className="loan-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Want to Cut Your Vehicle EMIs?</h2>
            <p>Start your refinance request now and get a better deal within 24 hours</p>
            <button className="cta-button" onClick={() => setIsFormOpen(true)}>
              Start Vehicle Re-Finance
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default VehicleRefinance;

