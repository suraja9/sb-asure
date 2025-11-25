import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import LoanForm from '../../../components/LoanForm/LoanForm';
import './VehicleFinance.css';

function VehicleFinance() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="loan-page vehicle-finance-page">
      <Navbar />
      <LoanForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        loanType="Vehicle Finance"
      />

      {/* Hero Section - Unique Design */}
      <section className="vehicle-finance-hero">
        <div className="vehicle-finance-hero__backdrop">
          <div className="vehicle-finance-hero__gradient"></div>
          <div className="vehicle-finance-hero__blur vehicle-finance-hero__blur--one"></div>
          <div className="vehicle-finance-hero__blur vehicle-finance-hero__blur--two"></div>
          <div className="loan-amount-visual">
            <div className="loan-amount-display">
              <div className="amount-label">Max Loan</div>
              <div className="amount-value">100%</div>
              <div className="amount-sub">Funding</div>
            </div>
          </div>
        </div>

        <div className="vehicle-finance-hero__ticker">
          <div className="ticker-item">
            <span>100%</span>
            <p>On-Road Funding</p>
          </div>
          <div className="ticker-item">
            <span>8%</span>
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

        <div className="vehicle-finance-hero__grid">
          <div className="vehicle-finance-hero__content">
            <div className="hero-eyebrow">
              <span>Vehicle Finance</span>
              <span className="pill">Drive Your Dream</span>
            </div>
            <h1>
              Get Instant
              <span className="hero-gradient-text"> Vehicle Finance</span>
              <br />
              Up to 100% Funding
            </h1>
            <p>
              Get tailor-made loans for cars, bikes, commercial vehicles, and fleets. Best-in-class interest rates,
              zero hidden charges, and quick disbursal to keep you moving.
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
                <p>On-road funding</p>
              </div>
              <div>
                <h3>24hrs</h3>
                <p>Quick approval</p>
              </div>
              <div>
                <h3>8%</h3>
                <p>Starting rate</p>
              </div>
            </div>
          </div>

          <div className="vehicle-finance-hero__visual">
            <div className="loan-card-stack">
              <div className="loan-card card-1">
                <div className="loan-card-header">
                  <h3>Vehicle Finance</h3>
                  <span className="badge">Approved</span>
                </div>
                <div className="loan-amount-display-card">
                  <div className="label">Loan Amount</div>
                  <div className="amount">₹5,00,000</div>
                  <div className="sub">7 Years Tenure</div>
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
                    100% On-Road Funding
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
                    Any Vehicle Type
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
            <h2>Vehicle Finance for Individuals & Businesses</h2>
            <p>Choose from a wide range of vehicle loan solutions tailored to your needs</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                Whether you want a personal car, superbike, or commercial fleet, we bring the best vehicle loan offers
                from top banks and NBFCs. Get end-to-end support from documentation to disbursal.
              </p>
              <p>
                Enjoy low down payment, step-up EMIs, balloon repayment, and special schemes for professionals, startups,
                and logistics companies. We also facilitate refinance on existing vehicles.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 13l2-2m0 0l7-7 7 7m-9 4v6h8v-6" />
                  </svg>
                </div>
                <h3>Any Vehicle Segment</h3>
                <p>New / Used cars, two-wheelers, CVs, tractors, fleets</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3>Minimal Down Payment</h3>
                <p>Funding up to 100% with attractive schemes</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Smarter EMIs</h3>
                <p>Step-up, step-down, or bullet repayment options</p>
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
              <h3>Instant Approval</h3>
              <p>Get approval within hours with digital documentation</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">02</div>
              <h3>Special Schemes</h3>
              <p>No-cost EMI, zero down payment, seasonal offers</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">03</div>
              <h3>Used Vehicle Loans</h3>
              <p>Attractive rates for pre-owned vehicles & fleets</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">04</div>
              <h3>Flexible Tenure</h3>
              <p>Tenure up to 7 years with easy EMI options</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">05</div>
              <h3>Doorstep Service</h3>
              <p>Documentation and delivery support at your location</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">06</div>
              <h3>Refinance Options</h3>
              <p>Lower your EMIs by refinancing existing vehicle loans</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="life-final-cta">
        <div className="container final-cta-card">
          <div>
            <h2>Ready to Hit the Road?</h2>
            <p>Apply for vehicle finance today and drive home your dream vehicle. Get a customized vehicle loan designed for your unique situation, needs, and budget.</p>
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

export default VehicleFinance;

