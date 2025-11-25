import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import LoanForm from '../../../components/LoanForm/LoanForm';
import './LoanAgainstMutualFund.css';

function LoanAgainstMutualFund() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="loan-page lamf-loan-page">
      <Navbar />
      <LoanForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        loanType="Loan Against Mutual Fund"
      />

      {/* Hero Section - Unique Design */}
      <section className="lamf-loan-hero">
        <div className="lamf-loan-hero__backdrop">
          <div className="lamf-loan-hero__gradient"></div>
          <div className="lamf-loan-hero__blur lamf-loan-hero__blur--one"></div>
          <div className="lamf-loan-hero__blur lamf-loan-hero__blur--two"></div>
          <div className="loan-amount-visual">
            <div className="loan-amount-display">
              <div className="amount-label">Max Loan</div>
              <div className="amount-value">80%</div>
              <div className="amount-sub">MF Value</div>
            </div>
          </div>
        </div>

        <div className="lamf-loan-hero__ticker">
          <div className="ticker-item">
            <span>80%</span>
            <p>Loan-to-Value</p>
          </div>
          <div className="ticker-item">
            <span>9.5%</span>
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

        <div className="lamf-loan-hero__grid">
          <div className="lamf-loan-hero__content">
            <div className="hero-eyebrow">
              <span>Mutual Fund Finance</span>
              <span className="pill">Stay Invested, Get Liquidity</span>
            </div>
            <h1>
              Get Instant
              <span className="hero-gradient-text"> Loan Against Mutual Funds</span>
              <br />
              Up to 80% of Value
            </h1>
            <p>
              Pledge your mutual fund units to access instant liquidity while your investments continue to grow.
              Attractive interest rates, digital process, and zero foreclosure charges.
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
                <h3>80%</h3>
                <p>Of MF value</p>
              </div>
              <div>
                <h3>5yrs</h3>
                <p>Max tenure</p>
              </div>
              <div>
                <h3>9.5%</h3>
                <p>Starting rate</p>
              </div>
            </div>
          </div>

          <div className="lamf-loan-hero__visual">
            <div className="loan-card-stack">
              <div className="loan-card card-1">
                <div className="loan-card-header">
                  <h3>Loan Against MF</h3>
                  <span className="badge">Approved</span>
                </div>
                <div className="loan-amount-display-card">
                  <div className="label">Loan Amount</div>
                  <div className="amount">₹10,00,000</div>
                  <div className="sub">5 Years Tenure</div>
                </div>
                <ul className="loan-features-list">
                  <li>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Stay Invested, Continue Earning
                  </li>
                  <li>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Same Day Disbursal
                  </li>
                  <li>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Flexible Repayment Options
                  </li>
                  <li>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Zero Foreclosure Charges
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
            <h2>Liquidity Without Redemption</h2>
            <p>Borrow against mutual funds to meet short-term needs without exiting investments</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                Loan Against Mutual Funds (LAMF) allows you to pledge debt or equity mutual fund units and raise funds
                quickly. Your investments stay intact, so you benefit from potential market upside and avoid exit loads.
              </p>
              <p>
                The entire process is digital with EDIS pledge creation, same-day approval, and flexible repayment. Pay
                only interest for the period used or opt for structured EMIs.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h11M9 21V3m6 6l4 4-4 4" />
                  </svg>
                </div>
                <h3>Digital Pledge</h3>
                <p>Online lien creation on CAMS/KFintech platforms</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3>Low Interest</h3>
                <p>Rates starting 9.5% with daily reducing balance</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Flexible Repayment</h3>
                <p>Bullet, overdraft, or EMI repayment models available</p>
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
              <h3>Stay Invested</h3>
              <p>No need to redeem and lose compounding benefits</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">02</div>
              <h3>Quick Approval</h3>
              <p>End-to-end paperless process with fast disbursal</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">03</div>
              <h3>No Prepayment Fee</h3>
              <p>Repay anytime without additional charges</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">04</div>
              <h3>Overdraft Facility</h3>
              <p>Pay interest only on the amount utilized</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">05</div>
              <h3>Portfolio Monitoring</h3>
              <p>Automated alerts for top-up or margin requirements</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">06</div>
              <h3>Multiple AMC Support</h3>
              <p>Works with major mutual funds registered with CAMS/Kfintech</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="life-final-cta">
        <div className="container final-cta-card">
          <div>
            <h2>Need Funds Without Disturbing Investments?</h2>
            <p>Apply for a Loan Against Mutual Funds and unlock liquidity instantly. Get a customized loan designed for your unique situation, needs, and budget.</p>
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

export default LoanAgainstMutualFund;

