import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import './LoanEligibility.css';

function LoanEligibility() {
  const [formData, setFormData] = useState({
    loanType: '',
    monthlyIncome: '',
    existingEMI: '',
    age: '',
    creditScore: '',
    employmentType: ''
  });
  const [results, setResults] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const calculateEligibility = () => {
    const income = parseFloat(formData.monthlyIncome) || 0;
    const existingEMI = parseFloat(formData.existingEMI) || 0;
    const creditScore = parseFloat(formData.creditScore) || 0;
    
    // Simple eligibility calculation (40% of income rule)
    const maxEMI = (income * 0.4) - existingEMI;
    const eligibleAmount = maxEMI * 12 * 20; // Rough calculation
    
    // Adjust based on credit score
    let multiplier = 1;
    if (creditScore >= 750) multiplier = 1.2;
    else if (creditScore >= 700) multiplier = 1.1;
    else if (creditScore >= 650) multiplier = 1.0;
    else multiplier = 0.8;
    
    return Math.max(0, eligibleAmount * multiplier);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsCalculating(true);
    
    setTimeout(() => {
      const eligibleAmount = calculateEligibility();
      const monthlyIncome = parseFloat(formData.monthlyIncome) || 0;
      const loanType = formData.loanType;
      
      // Calculate EMI for different tenures
      const interestRate = loanType === 'home' ? 8.5 : loanType === 'personal' ? 12 : 10;
      const tenures = [5, 10, 15, 20];
      
      const emiOptions = tenures.map(tenure => {
        const monthlyRate = interestRate / 12 / 100;
        const emi = (eligibleAmount * monthlyRate * Math.pow(1 + monthlyRate, tenure * 12)) / 
                   (Math.pow(1 + monthlyRate, tenure * 12) - 1);
        return { tenure, emi: Math.round(emi) };
      });
      
      setResults({
        eligibleAmount: Math.round(eligibleAmount),
        emiOptions,
        interestRate,
        loanType,
        monthlyIncome
      });
      setIsCalculating(false);
    }, 1500);
  };

  return (
    <div className="loan-eligibility-page">
      <Navbar />
      
      {/* Hero Section */}
      <section className="eligibility-hero">
        <div className="eligibility-hero-backdrop">
          <div className="eligibility-hero-gradient"></div>
          <div className="calculator-visual">
            <div className="calc-screen">
              <div className="calc-display">
                <div className="calc-label">Eligible Amount</div>
                <div className="calc-amount">₹25,00,000</div>
              </div>
            </div>
            <div className="calc-buttons">
              <div className="calc-button"></div>
              <div className="calc-button"></div>
              <div className="calc-button"></div>
              <div className="calc-button"></div>
            </div>
          </div>
        </div>
        <div className="eligibility-hero-container">
          <div className="breadcrumb">
            <Link to="/tools">Tools</Link>
            <span>/</span>
            <span>Loan Eligibility Checker</span>
          </div>
          <div className="hero-layout">
            <div className="hero-content">
              <div className="hero-badge">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Instant Check</span>
              </div>
              <h1 className="eligibility-hero-title">
                Check Your Loan
                <span className="gradient-text"> Eligibility</span>
              </h1>
              <p className="eligibility-hero-subtitle">
                Instantly check how much loan amount you're eligible for based on your income, credit score, and financial profile
              </p>
              <div className="hero-features">
                <div className="feature-tag">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Instant Results</span>
                </div>
                <div className="feature-tag">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>100% Free</span>
                </div>
                <div className="feature-tag">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>EMI Calculator</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="eligibility-form-section">
        <div className="eligibility-container">
          <div className="form-card">
            <h2 className="form-title">Enter Your Details</h2>
            <p className="form-subtitle">Get instant eligibility results in seconds</p>
            
            <form onSubmit={handleSubmit} className="eligibility-form">
              <div className="form-grid">
                <div className="form-group full-width">
                  <label htmlFor="loanType">Loan Type</label>
                  <select
                    id="loanType"
                    name="loanType"
                    value={formData.loanType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select loan type</option>
                    <option value="personal">Personal Loan</option>
                    <option value="home">Home Loan</option>
                    <option value="business">Business Loan</option>
                    <option value="vehicle">Vehicle Loan</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="monthlyIncome">Monthly Income (₹)</label>
                  <input
                    type="number"
                    id="monthlyIncome"
                    name="monthlyIncome"
                    value={formData.monthlyIncome}
                    onChange={handleChange}
                    placeholder="e.g., 50000"
                    min="0"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="existingEMI">Existing EMI (₹)</label>
                  <input
                    type="number"
                    id="existingEMI"
                    name="existingEMI"
                    value={formData.existingEMI}
                    onChange={handleChange}
                    placeholder="e.g., 10000"
                    min="0"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="age">Age</label>
                  <input
                    type="number"
                    id="age"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="Enter your age"
                    min="21"
                    max="65"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="creditScore">Credit Score</label>
                  <input
                    type="number"
                    id="creditScore"
                    name="creditScore"
                    value={formData.creditScore}
                    onChange={handleChange}
                    placeholder="e.g., 750"
                    min="300"
                    max="900"
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label htmlFor="employmentType">Employment Type</label>
                  <select
                    id="employmentType"
                    name="employmentType"
                    value={formData.employmentType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select</option>
                    <option value="salaried">Salaried</option>
                    <option value="self-employed">Self-Employed</option>
                    <option value="business">Business Owner</option>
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
                    Check Eligibility
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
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
        <section className="eligibility-results-section">
          <div className="eligibility-container">
            <div className="results-card">
              <div className="results-header">
                <h2 className="results-title">Your Loan Eligibility</h2>
                <div className="eligible-amount">
                  <span className="amount-label">Eligible Amount</span>
                  <span className="amount-value">₹{results.eligibleAmount.toLocaleString()}</span>
                </div>
              </div>

              <div className="results-details">
                <div className="detail-item">
                  <span className="detail-label">Loan Type</span>
                  <span className="detail-value">{results.loanType.charAt(0).toUpperCase() + results.loanType.slice(1)} Loan</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Interest Rate</span>
                  <span className="detail-value">{results.interestRate}% p.a.</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Monthly Income</span>
                  <span className="detail-value">₹{results.monthlyIncome.toLocaleString()}</span>
                </div>
              </div>

              <div className="emi-options">
                <h3 className="emi-title">EMI Options</h3>
                <div className="emi-grid">
                  {results.emiOptions.map((option, index) => (
                    <div key={index} className="emi-card">
                      <div className="emi-tenure">{option.tenure} Years</div>
                      <div className="emi-amount">₹{option.emi.toLocaleString()}</div>
                      <div className="emi-label">per month</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="results-cta">
                <button className="cta-btn-primary">Apply for Loan</button>
                <button className="cta-btn-secondary">Get Best Offers</button>
              </div>
            </div>

            {/* Tips Section */}
            <div className="tips-section">
              <h3 className="tips-title">Tips to Improve Eligibility</h3>
              <div className="tips-grid">
                <div className="tip-card">
                  <div className="tip-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4>Improve Credit Score</h4>
                  <p>Maintain a credit score above 750 for better rates and higher eligibility</p>
                </div>
                <div className="tip-card">
                  <div className="tip-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4>Reduce Existing Debt</h4>
                  <p>Lower your existing EMI obligations to increase loan eligibility</p>
                </div>
                <div className="tip-card">
                  <div className="tip-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h4>Stable Employment</h4>
                  <p>Longer employment history increases your chances of approval</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}

export default LoanEligibility;

