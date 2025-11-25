import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import './PlanGuide.css';

function PlanGuide() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);

  const categories = [
    {
      id: 'insurance',
      title: 'Insurance Plans',
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      color: '#2196F3',
      steps: [
        {
          title: 'Assess Your Needs',
          description: 'Determine what you need to protect - your life, health, property, or business.',
          checklist: [
            'Calculate your family\'s financial needs',
            'Assess your assets and liabilities',
            'Consider future goals (education, retirement)',
            'Evaluate existing coverage'
          ]
        },
        {
          title: 'Choose Coverage Type',
          description: 'Select the right type of insurance based on your requirements.',
          checklist: [
            'Life Insurance for family protection',
            'Health Insurance for medical expenses',
            'Property Insurance for assets',
            'Specialized insurance (vehicle, travel, etc.)'
          ]
        },
        {
          title: 'Calculate Coverage Amount',
          description: 'Determine how much coverage you need based on your financial situation.',
          checklist: [
            'Use 10-15x annual income rule for life insurance',
            'Consider outstanding debts and loans',
            'Factor in future expenses',
            'Account for inflation'
          ]
        },
        {
          title: 'Compare Plans',
          description: 'Compare different plans from various providers to find the best fit.',
          checklist: [
            'Compare premiums and benefits',
            'Check claim settlement ratio',
            'Review policy terms and conditions',
            'Consider riders and add-ons'
          ]
        },
        {
          title: 'Finalize & Purchase',
          description: 'Complete the purchase process and ensure proper documentation.',
          checklist: [
            'Fill application form accurately',
            'Complete medical examination if required',
            'Review policy documents carefully',
            'Keep documents safe for future reference'
          ]
        }
      ]
    },
    {
      id: 'investment',
      title: 'Investment Plans',
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      color: '#4CAF50',
      steps: [
        {
          title: 'Define Your Goals',
          description: 'Clearly identify what you want to achieve with your investments.',
          checklist: [
            'Set short-term goals (1-3 years)',
            'Set medium-term goals (3-7 years)',
            'Set long-term goals (7+ years)',
            'Prioritize your goals'
          ]
        },
        {
          title: 'Assess Risk Tolerance',
          description: 'Understand how much risk you can comfortably take.',
          checklist: [
            'Take our risk profile assessment',
            'Consider your age and time horizon',
            'Evaluate your financial stability',
            'Factor in your investment experience'
          ]
        },
        {
          title: 'Choose Investment Type',
          description: 'Select investment instruments that match your goals and risk profile.',
          checklist: [
            'Equity for long-term growth',
            'Debt for stability and income',
            'Hybrid for balanced approach',
            'Consider tax-saving options'
          ]
        },
        {
          title: 'Diversify Portfolio',
          description: 'Spread your investments across different asset classes.',
          checklist: [
            'Allocate across equity, debt, and gold',
            'Diversify within each asset class',
            'Consider international exposure',
            'Rebalance periodically'
          ]
        },
        {
          title: 'Start Investing',
          description: 'Begin your investment journey with a systematic approach.',
          checklist: [
            'Start with SIP for mutual funds',
            'Set up automatic investments',
            'Monitor and review regularly',
            'Stay disciplined and patient'
          ]
        }
      ]
    }
  ];

  const selectedCategoryData = categories.find(cat => cat.id === selectedCategory);

  return (
    <div className="plan-guide-page">
      <Navbar />
      
      {/* Hero Section */}
      <section className="guide-hero">
        <div className="guide-hero-backdrop">
          <div className="guide-hero-gradient"></div>
          <div className="steps-visual">
            <div className="step-visual-item active">
              <div className="step-visual-number">1</div>
              <div className="step-visual-line"></div>
            </div>
            <div className="step-visual-item">
              <div className="step-visual-number">2</div>
              <div className="step-visual-line"></div>
            </div>
            <div className="step-visual-item">
              <div className="step-visual-number">3</div>
              <div className="step-visual-line"></div>
            </div>
            <div className="step-visual-item">
              <div className="step-visual-number">4</div>
              <div className="step-visual-line"></div>
            </div>
            <div className="step-visual-item">
              <div className="step-visual-number">5</div>
            </div>
          </div>
        </div>
        <div className="guide-hero-container">
          <div className="breadcrumb">
            <Link to="/tools">Tools</Link>
            <span>/</span>
            <span>Right Plan Selection Guide</span>
          </div>
          <div className="hero-content-wrapper">
            <div className="hero-text-side">
              <div className="hero-badge">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
                <span>Step-by-Step Guide</span>
              </div>
              <h1 className="guide-hero-title">
                Choose the Right
                <span className="gradient-text"> Plan for You</span>
              </h1>
              <p className="guide-hero-subtitle">
                Step-by-step guide to choose the perfect insurance or investment plan tailored to your unique needs and goals
              </p>
              <div className="guide-features">
                <div className="guide-feature">
                  <div className="feature-icon">✓</div>
                  <span>Interactive Checklist</span>
                </div>
                <div className="guide-feature">
                  <div className="feature-icon">✓</div>
                  <span>Expert Tips</span>
                </div>
                <div className="guide-feature">
                  <div className="feature-icon">✓</div>
                  <span>Personalized Path</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!selectedCategory ? (
        <section className="category-selection-section">
          <div className="guide-container">
            <div className="section-header">
              <h2 className="section-title">Select a Category</h2>
              <p className="section-subtitle">Choose the type of plan you want to select</p>
            </div>
            <div className="categories-grid">
              {categories.map((category) => (
                <div
                  key={category.id}
                  className="category-card"
                  onClick={() => setSelectedCategory(category.id)}
                  style={{ '--category-color': category.color }}
                >
                  <div className="category-icon" style={{ '--category-color': category.color }}>
                    {category.icon}
                  </div>
                  <h3 className="category-title">{category.title}</h3>
                  <p className="category-description">
                    {category.id === 'insurance' 
                      ? 'Find the perfect insurance plan to protect what matters most'
                      : 'Discover investment options that align with your financial goals'}
                  </p>
                  <div className="category-cta">
                    <span>Get Started</span>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="guide-steps-section">
          <div className="guide-container">
            <div className="guide-header">
              <button className="back-btn" onClick={() => {
                setSelectedCategory(null);
                setCurrentStep(0);
              }}>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Categories
              </button>
              <h2 className="guide-category-title">{selectedCategoryData.title}</h2>
              <div className="steps-progress">
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ 
                      width: `${((currentStep + 1) / selectedCategoryData.steps.length) * 100}%`,
                      backgroundColor: selectedCategoryData.color
                    }}
                  ></div>
                </div>
                <div className="progress-text">
                  Step {currentStep + 1} of {selectedCategoryData.steps.length}
                </div>
              </div>
            </div>

            <div className="step-card">
              <div className="step-number" style={{ backgroundColor: selectedCategoryData.color }}>
                {currentStep + 1}
              </div>
              <h3 className="step-title">{selectedCategoryData.steps[currentStep].title}</h3>
              <p className="step-description">{selectedCategoryData.steps[currentStep].description}</p>
              
              <div className="checklist">
                <h4 className="checklist-title">Action Items:</h4>
                <ul className="checklist-items">
                  {selectedCategoryData.steps[currentStep].checklist.map((item, index) => (
                    <li key={index} className="checklist-item">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="step-navigation">
                <button
                  className="nav-btn prev-btn"
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                >
                  Previous
                </button>
                {currentStep < selectedCategoryData.steps.length - 1 ? (
                  <button
                    className="nav-btn next-btn"
                    onClick={() => setCurrentStep(currentStep + 1)}
                    style={{ backgroundColor: selectedCategoryData.color }}
                  >
                    Next Step
                  </button>
                ) : (
                  <button
                    className="nav-btn complete-btn"
                    onClick={() => {
                      setSelectedCategory(null);
                      setCurrentStep(0);
                    }}
                    style={{ backgroundColor: selectedCategoryData.color }}
                  >
                    Complete Guide
                  </button>
                )}
              </div>
            </div>

            {/* Step Indicators */}
            <div className="step-indicators">
              {selectedCategoryData.steps.map((step, index) => (
                <div
                  key={index}
                  className={`step-indicator ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
                  onClick={() => setCurrentStep(index)}
                  style={{ '--category-color': selectedCategoryData.color }}
                >
                  <div className="indicator-dot"></div>
                  <span className="indicator-label">{step.title}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}

export default PlanGuide;

