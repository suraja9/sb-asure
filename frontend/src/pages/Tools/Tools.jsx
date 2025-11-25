import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import './Tools.css';

function Tools() {
  const tools = [
    {
      id: 'life-insurance-comparison',
      title: 'Life Insurance Comparison',
      description: 'Compare premiums, coverage, and benefits across top insurance providers to find the best plan for your needs.',
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      color: '#2196F3',
      features: ['Compare 50+ plans', 'Side-by-side analysis', 'Premium calculator', 'Coverage comparison']
    },
    {
      id: 'loan-eligibility',
      title: 'Loan Eligibility Checker',
      description: 'Instantly check how much loan amount you\'re eligible for based on your income, credit score, and financial profile.',
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: '#4CAF50',
      features: ['Instant eligibility check', 'Multiple loan types', 'EMI calculator', 'Best offers']
    },
    {
      id: 'risk-profile',
      title: 'Investment Risk Profile',
      description: 'Discover your risk tolerance and get personalized investment recommendations based on your financial goals and preferences.',
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      color: '#9C27B0',
      features: ['Risk assessment', 'Personalized portfolio', 'Goal-based planning', 'Expert recommendations']
    },
    {
      id: 'plan-guide',
      title: 'Right Plan Selection Guide',
      description: 'Step-by-step guide to choose the perfect insurance or investment plan tailored to your unique needs and goals.',
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      color: '#FF9800',
      features: ['Interactive guide', 'Plan recommendations', 'Cost analysis', 'Feature comparison']
    }
  ];

  return (
    <div className="tools-page">
      <Navbar />
      
      {/* Hero Section */}
      <section className="tools-hero">
        <div className="tools-hero-backdrop">
          <div className="tools-hero-gradient"></div>
          <div className="tools-hero-blur tools-hero-blur--one"></div>
          <div className="tools-hero-blur tools-hero-blur--two"></div>
        </div>
        <div className="tools-hero-container">
          <div className="tools-hero-badge">
            <span className="badge-dot"></span>
            Smart Financial Tools
          </div>
          <h1 className="tools-hero-title">
            Make Informed Financial
            <span className="gradient-text"> Decisions</span>
          </h1>
          <p className="tools-hero-subtitle">
            Empower yourself with our comprehensive suite of financial calculators, comparison tools, and interactive guides. 
            Make confident choices about insurance, loans, and investments with data-driven insights.
          </p>
          <div className="tools-hero-stats">
            <div className="hero-stat">
              <div className="stat-number">4</div>
              <div className="stat-label">Powerful Tools</div>
            </div>
            <div className="hero-stat">
              <div className="stat-number">100%</div>
              <div className="stat-label">Free to Use</div>
            </div>
            <div className="hero-stat">
              <div className="stat-number">Instant</div>
              <div className="stat-label">Results</div>
            </div>
          </div>
        </div>
        <div className="tools-hero-wave">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Tools Grid Section */}
      <section className="tools-grid-section">
        <div className="tools-container">
          <div className="tools-section-header">
            <div className="section-label">Our Tools</div>
            <h2 className="section-title">Choose Your Financial Tool</h2>
            <p className="section-subtitle">Each tool is designed to help you make better financial decisions with confidence</p>
          </div>
          <div className="tools-grid">
            {tools.map((tool) => (
              <Link key={tool.id} to={`/tools/${tool.id}`} className="tool-card">
                <div className="tool-card-glow" style={{ '--tool-color': tool.color }}></div>
                <div className="tool-icon-wrapper" style={{ '--tool-color': tool.color }}>
                  <div className="tool-icon">{tool.icon}</div>
                </div>
                <h3 className="tool-title">{tool.title}</h3>
                <p className="tool-description">{tool.description}</p>
                <div className="tool-features">
                  {tool.features.map((feature, idx) => (
                    <div key={idx} className="tool-feature-tag">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="14" height="14">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </div>
                  ))}
                </div>
                <div className="tool-cta">
                  <span>Get Started</span>
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="tools-benefits-section">
        <div className="tools-container">
          <div className="benefits-header">
            <h2 className="benefits-title">Why Use Our Tools?</h2>
            <p className="benefits-subtitle">Get accurate, unbiased insights to make smarter financial decisions</p>
          </div>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3>100% Free</h3>
              <p>All tools are completely free to use with no hidden charges or subscriptions</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3>Instant Results</h3>
              <p>Get immediate insights and calculations without waiting or registration</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3>Accurate Calculations</h3>
              <p>Powered by industry-standard formulas and up-to-date market data</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3>Secure & Private</h3>
              <p>Your data is never stored. All calculations happen locally in your browser</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3>Expert Guidance</h3>
              <p>Get recommendations backed by financial experts and industry best practices</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3>Always Updated</h3>
              <p>Our tools are regularly updated with the latest rates, policies, and market trends</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Tools;

