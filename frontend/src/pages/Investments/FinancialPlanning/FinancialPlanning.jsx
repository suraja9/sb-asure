import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import InvestmentForm from '../../../components/InvestmentForm/InvestmentForm';
import './FinancialPlanning.css';

function FinancialPlanning() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="investment-page financial-planning-page">
      <Navbar />
      <InvestmentForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        investmentType="Financial Planning"
      />

      {/* Hero Section - Unique Financial Planning Design */}
      <section className="financial-planning-hero">
        <div className="financial-planning-hero__backdrop">
          <div className="financial-planning-hero__gradient"></div>
          <div className="financial-planning-hero__blur financial-planning-hero__blur--one"></div>
          <div className="financial-planning-hero__blur financial-planning-hero__blur--two"></div>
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
                  d="M 20 120 L 60 100 L 100 80 L 140 60 L 180 50 L 220 40 L 240 35 L 240 160 L 20 160 Z"
                />
                <path
                  className="chart-line"
                  d="M 20 120 L 60 100 L 100 80 L 140 60 L 180 50 L 220 40 L 240 35"
                />
                <circle cx="240" cy="35" r="4" fill="rgba(255,255,255,0.9)" />
              </svg>
            </div>
          </div>
        </div>

        <div className="financial-planning-hero__grid">
          <div className="financial-planning-hero__content">
            <div className="hero-eyebrow">
              <span>Wealth Management</span>
              <span className="pill">Comprehensive</span>
            </div>
            <h1>
              Achieve Your Financial Goals with
              <span className="hero-gradient-text"> Financial Planning</span>
              <br />
              Expert Guidance, Personalized Plans
            </h1>
            <p>
              Financial planning is the roadmap to achieving your life goals. Our expert financial advisors 
              create personalized financial plans based on your income, expenses, goals, and risk profile. 
              From retirement planning to children's education, tax optimization to wealth creation, we help 
              you build a comprehensive financial strategy.
            </p>
            <div className="cta-row">
              <button className="btn-primary" onClick={() => setIsFormOpen(true)}>
                Get Financial Plan
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button className="btn-secondary">
                Book Consultation
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
            <div className="hero-feature-ribbon">
              <div>
                <h3>Custom</h3>
                <p>Plans</p>
              </div>
              <div>
                <h3>Expert</h3>
                <p>Advisors</p>
              </div>
              <div>
                <h3>Holistic</h3>
                <p>Approach</p>
              </div>
            </div>
          </div>

          <div className="financial-planning-hero__visual">
            <div className="financial-planning-dashboard">
              <div className="dashboard-header">
                <h3>Financial Plan</h3>
                <div className="trend">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="12" height="12">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  <span>On Track</span>
                </div>
              </div>
              <div className="financial-planning-value">
                <div className="label">Net Worth</div>
                <div className="value">₹50,00,000</div>
                <div className="return">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  Goals: 3/5 Achieved
                </div>
              </div>
              <div className="fund-breakdown">
                <div className="fund-item retirement">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Retirement Fund</div>
                    <div className="fund-item-type">On Track</div>
                  </div>
                  <div className="fund-item-value">₹25L</div>
                </div>
                <div className="fund-item education">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Education Fund</div>
                    <div className="fund-item-type">In Progress</div>
                  </div>
                  <div className="fund-item-value">₹15L</div>
                </div>
                <div className="fund-item emergency">
                  <div className="fund-item-info">
                    <div className="fund-item-name">Emergency Fund</div>
                    <div className="fund-item-type">Complete</div>
                  </div>
                  <div className="fund-item-value">₹10L</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="life-feature-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Financial Planning Matters</h2>
            <p>Financial planning helps you achieve your life goals systematically, with expert guidance and personalized strategies tailored to your unique situation</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                Financial planning is not just about investing—it's about creating a comprehensive strategy 
                to achieve all your life goals. Whether you want to retire comfortably, fund your children's 
                education, buy a home, or build wealth, a well-structured financial plan acts as your roadmap.
              </p>
              <p>
                Our financial planning process includes analyzing your current financial situation, identifying 
                your goals, creating a budget, building an emergency fund, optimizing taxes, planning for 
                retirement, and creating an investment strategy. We take a holistic approach, considering 
                all aspects of your financial life to create a plan that works for you.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3>Goal-Based Planning</h3>
                <p>Create specific plans for each financial goal - retirement, education, home purchase, and more</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Tax Optimization</h3>
                <p>Maximize your tax savings through strategic planning and investment selection</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3>Risk Management</h3>
                <p>Protect your financial future with insurance, emergency funds, and risk mitigation strategies</p>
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
              <h3>Goal-Based Planning</h3>
              <p>Create specific, actionable plans for each financial goal with timelines and milestones</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">02</div>
              <h3>Tax Optimization</h3>
              <p>Maximize tax savings through strategic planning, investment selection, and timing</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">03</div>
              <h3>Risk Management</h3>
              <p>Protect your financial future with appropriate insurance and emergency fund planning</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">04</div>
              <h3>Retirement Planning</h3>
              <p>Build a comprehensive retirement plan to ensure financial independence in your golden years</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">05</div>
              <h3>Investment Strategy</h3>
              <p>Create a diversified investment portfolio aligned with your risk profile and goals</p>
            </div>
            <div className="plan-card">
              <div className="plan-tag">06</div>
              <h3>Regular Reviews</h3>
              <p>Ongoing monitoring and adjustments to keep your plan on track as life changes</p>
            </div>
          </div>
        </div>
      </section>

      <section className="life-final-cta">
        <div className="container final-cta-card">
          <div>
            <h2>Start Your Financial Planning Journey Today</h2>
            <p>Don't leave your financial future to chance. Get a comprehensive financial plan tailored to your unique situation, goals, and risk profile. Our expert advisors will help you create a roadmap to financial success.</p>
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

export default FinancialPlanning;

