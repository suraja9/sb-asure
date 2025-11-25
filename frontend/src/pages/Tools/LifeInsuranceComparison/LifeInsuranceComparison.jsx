import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import './LifeInsuranceComparison.css';

function LifeInsuranceComparison() {
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    coverage: '',
    term: '',
    smoking: ''
  });
  const [results, setResults] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsCalculating(true);
    
    // Simulate calculation
    setTimeout(() => {
      const mockResults = [
        {
          provider: 'LIC',
          planName: 'Term Plan Premium',
          annualPremium: 12000,
          monthlyPremium: 1000,
          coverage: formData.coverage || 5000000,
          features: ['Death Benefit', 'Tax Benefits', 'Riders Available'],
          rating: 4.5,
          claimRatio: 98.5
        },
        {
          provider: 'HDFC Life',
          planName: 'Term Assurance',
          annualPremium: 11000,
          monthlyPremium: 917,
          coverage: formData.coverage || 5000000,
          features: ['Death Benefit', 'Accidental Benefit', 'Tax Benefits'],
          rating: 4.7,
          claimRatio: 99.2
        },
        {
          provider: 'ICICI Prudential',
          planName: 'iProtect Smart',
          annualPremium: 10500,
          monthlyPremium: 875,
          coverage: formData.coverage || 5000000,
          features: ['Death Benefit', 'Critical Illness', 'Tax Benefits'],
          rating: 4.6,
          claimRatio: 98.8
        },
        {
          provider: 'SBI Life',
          planName: 'eShield',
          annualPremium: 11500,
          monthlyPremium: 958,
          coverage: formData.coverage || 5000000,
          features: ['Death Benefit', 'Tax Benefits', 'Online Purchase'],
          rating: 4.4,
          claimRatio: 97.9
        }
      ].sort((a, b) => a.annualPremium - b.annualPremium);
      
      setResults(mockResults);
      setIsCalculating(false);
    }, 1500);
  };

  return (
    <div className="comparison-page">
      <Navbar />
      
      {/* Hero Section */}
      <section className="comparison-hero">
        <div className="comparison-hero-backdrop">
          <div className="comparison-hero-gradient"></div>
          <div className="floating-cards">
            <div className="floating-card card-1">
              <div className="card-header">LIC</div>
              <div className="card-premium">₹12K/yr</div>
            </div>
            <div className="floating-card card-2">
              <div className="card-header">HDFC</div>
              <div className="card-premium">₹11K/yr</div>
            </div>
            <div className="floating-card card-3">
              <div className="card-header">ICICI</div>
              <div className="card-premium">₹10.5K/yr</div>
            </div>
          </div>
        </div>
        <div className="comparison-hero-container">
          <div className="breadcrumb">
            <Link to="/tools">Tools</Link>
            <span>/</span>
            <span>Life Insurance Comparison</span>
          </div>
          <div className="hero-content-split">
            <div className="hero-text-content">
              <div className="hero-badge">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <span>Smart Comparison</span>
              </div>
              <h1 className="comparison-hero-title">
                Compare Life Insurance
                <span className="gradient-text"> Plans</span>
              </h1>
              <p className="comparison-hero-subtitle">
                Compare premiums, coverage, and benefits across top insurance providers to find the best plan for your needs
              </p>
              <div className="hero-stats">
                <div className="stat-item">
                  <div className="stat-number">50+</div>
                  <div className="stat-label">Plans</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">10+</div>
                  <div className="stat-label">Providers</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">Instant</div>
                  <div className="stat-label">Results</div>
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="comparison-preview">
                <div className="preview-header">Quick Comparison</div>
                <div className="preview-cards">
                  <div className="preview-card">
                    <div className="preview-provider">LIC</div>
                    <div className="preview-price">₹12,000</div>
                    <div className="preview-coverage">₹50L Coverage</div>
                  </div>
                  <div className="preview-card highlight">
                    <div className="best-badge-small">Best Value</div>
                    <div className="preview-provider">HDFC</div>
                    <div className="preview-price">₹11,000</div>
                    <div className="preview-coverage">₹50L Coverage</div>
                  </div>
                  <div className="preview-card">
                    <div className="preview-provider">ICICI</div>
                    <div className="preview-price">₹10,500</div>
                    <div className="preview-coverage">₹50L Coverage</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Form */}
      <section className="comparison-form-section">
        <div className="comparison-container">
          <div className="form-card">
            <h2 className="form-title">Enter Your Details</h2>
            <p className="form-subtitle">Fill in the information below to get personalized comparisons</p>
            
            <form onSubmit={handleSubmit} className="comparison-form">
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="age">Age</label>
                  <input
                    type="number"
                    id="age"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="Enter your age"
                    min="18"
                    max="65"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="gender">Gender</label>
                  <select
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="coverage">Coverage Amount (₹)</label>
                  <input
                    type="number"
                    id="coverage"
                    name="coverage"
                    value={formData.coverage}
                    onChange={handleChange}
                    placeholder="e.g., 5000000"
                    min="100000"
                    step="100000"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="term">Policy Term (Years)</label>
                  <input
                    type="number"
                    id="term"
                    name="term"
                    value={formData.term}
                    onChange={handleChange}
                    placeholder="e.g., 30"
                    min="10"
                    max="40"
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label htmlFor="smoking">Do you smoke?</label>
                  <select
                    id="smoking"
                    name="smoking"
                    value={formData.smoking}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select</option>
                    <option value="no">No</option>
                    <option value="yes">Yes</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="submit-btn" disabled={isCalculating}>
                {isCalculating ? (
                  <>
                    <span className="spinner"></span>
                    Calculating...
                  </>
                ) : (
                  <>
                    Compare Plans
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Results Section */}
      {results && (
        <section className="comparison-results-section">
          <div className="comparison-container">
            <div className="results-header">
              <h2 className="results-title">Comparison Results</h2>
              <p className="results-subtitle">Based on your requirements, here are the best plans for you</p>
            </div>

            <div className="comparison-table-wrapper">
              <div className="comparison-table">
                <div className="table-header">
                  <div className="table-cell">Provider</div>
                  <div className="table-cell">Plan Name</div>
                  <div className="table-cell">Annual Premium</div>
                  <div className="table-cell">Monthly Premium</div>
                  <div className="table-cell">Coverage</div>
                  <div className="table-cell">Rating</div>
                  <div className="table-cell">Action</div>
                </div>
                {results.map((plan, index) => (
                  <div key={index} className={`table-row ${index === 0 ? 'best-value' : ''}`}>
                    <div className="table-cell">
                      <div className="provider-name">{plan.provider}</div>
                      {index === 0 && <span className="best-badge">Best Value</span>}
                    </div>
                    <div className="table-cell">{plan.planName}</div>
                    <div className="table-cell">
                      <div className="premium-amount">₹{plan.annualPremium.toLocaleString()}</div>
                      <div className="premium-label">per year</div>
                    </div>
                    <div className="table-cell">
                      <div className="premium-amount">₹{plan.monthlyPremium.toLocaleString()}</div>
                      <div className="premium-label">per month</div>
                    </div>
                    <div className="table-cell">
                      <div className="coverage-amount">₹{(plan.coverage / 100000).toFixed(0)}L</div>
                    </div>
                    <div className="table-cell">
                      <div className="rating">
                        <span className="rating-stars">{'★'.repeat(Math.floor(plan.rating))}</span>
                        <span className="rating-value">{plan.rating}</span>
                      </div>
                      <div className="claim-ratio">Claim Ratio: {plan.claimRatio}%</div>
                    </div>
                    <div className="table-cell">
                      <button className="action-btn">Get Quote</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Features Comparison */}
            <div className="features-comparison">
              <h3 className="features-title">Key Features Comparison</h3>
              <div className="features-grid">
                {results.map((plan, index) => (
                  <div key={index} className="feature-card">
                    <div className="feature-card-header">
                      <h4>{plan.provider}</h4>
                      {index === 0 && <span className="best-badge-small">Best</span>}
                    </div>
                    <ul className="feature-list">
                      {plan.features.map((feature, idx) => (
                        <li key={idx}>
                          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}

export default LifeInsuranceComparison;

