import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import InsuranceForm from '../../../components/InsuranceForm/InsuranceForm';
import './HousingInsurance.css';

function HousingInsurance() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="insurance-page housing-insurance-page">
      <Navbar />
      <InsuranceForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        insuranceType="Housing Insurance"
      />

      {/* Hero Section - Redesigned */}
      <section className="housing-hero-new">
        <div className="hero-background">
          <div className="hero-gradient-mesh"></div>
          <div className="floating-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
          </div>
        </div>

        <div className="hero-container-new">
          <div className="hero-content-new">
            <div className="hero-badge">
              <span className="badge-icon">🏠</span>
              <span>Trusted by 15,000+ Homeowners</span>
            </div>
            
            <h1 className="hero-title-new">
              <span className="title-line-1">Protect Your</span>
              <span className="title-line-2">
                <span className="gradient-text">Home & Belongings</span>
                <span className="title-accent"> Forever</span>
              </span>
            </h1>
            
            <p className="hero-description">
              Secure your most valuable asset. From fire and theft to natural disasters—we ensure your home and belongings are fully covered with comprehensive protection.
            </p>

            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Rebuilding Cost</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-number">20 Days</div>
                <div className="stat-label">Claim Settlement</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Claims Support</div>
              </div>
            </div>

            <div className="hero-cta-group">
              <button className="btn-hero-primary" onClick={() => setIsFormOpen(true)}>
                <span>Get Your Free Quote</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button className="btn-hero-secondary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Watch How It Works</span>
              </button>
            </div>
          </div>

          <div className="hero-visual-new">
            <div className="insurance-card-3d">
              <div className="card-header">
                <div className="card-icon">🏡</div>
                <div>
                  <div className="card-title">Home Shield Premium</div>
                  <div className="card-subtitle">Active Policy</div>
                </div>
              </div>
              <div className="card-coverage">
                <div className="coverage-amount">₹1.5 Crores</div>
                <div className="coverage-label">Coverage Amount</div>
                  </div>
              <div className="card-details">
                <div className="detail-item">
                  <span className="detail-label">Premium</span>
                  <span className="detail-value">₹18,000/year</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Property</span>
                  <span className="detail-value">Residential</span>
                </div>
              </div>
              <div className="card-benefits">
                <div className="benefit-tag">Fire & Theft</div>
                <div className="benefit-tag">Natural Disasters</div>
                <div className="benefit-tag">Liability Cover</div>
              </div>
            </div>
            <div className="floating-elements">
              <div className="float-element float-1">✓ Fast Claims</div>
              <div className="float-element float-2">✓ 100% Rebuilding</div>
              <div className="float-element float-3">✓ 24/7 Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="why-choose-section">
        <div className="container-new">
          <div className="section-intro">
            <span className="section-label">Why Housing Insurance?</span>
            <h2 className="section-title-new">Your Home's Complete Protection</h2>
            <p className="section-description">
              Housing insurance isn't just about disasters—it's about ensuring your home and belongings are fully protected, giving you peace of mind.
            </p>
          </div>

          <div className="features-grid-new">
            <div className="feature-card-new">
              <div className="feature-icon-wrapper">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
              <h3>Structure Coverage</h3>
              <p>Protection for your home's structure and fixtures—complete peace of mind.</p>
              </div>

            <div className="feature-card-new">
              <div className="feature-icon-wrapper">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <h3>Contents Protection</h3>
              <p>Coverage for furniture and personal belongings—protect what matters most.</p>
              </div>

            <div className="feature-card-new">
              <div className="feature-icon-wrapper">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              <h3>Quick Claims</h3>
              <p>Fast and efficient claim processing—get back to normal quickly.</p>
            </div>

            <div className="feature-card-new">
              <div className="feature-icon-wrapper">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3>Rebuilding Cost</h3>
              <p>Coverage based on reconstruction cost—ensure full replacement value.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section - Redesigned */}
      <section className="benefits-section-new">
        <div className="container-new">
          <div className="benefits-header">
            <h2 className="benefits-title">Comprehensive Protection for Every Need</h2>
            <p className="benefits-subtitle">Choose the coverage that matches your home's unique requirements</p>
          </div>

          <div className="benefits-grid-new">
            <div className="benefit-card-new">
              <div className="benefit-number">01</div>
              <div className="benefit-content">
              <h3>Fire & Natural Disasters</h3>
                <p>Coverage for fire, earthquake, flood, and other natural calamities ensuring your home is fully protected.</p>
                <div className="benefit-highlight">Complete Disaster Protection</div>
              </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">02</div>
              <div className="benefit-content">
              <h3>Theft & Burglary</h3>
                <p>Protection against theft of belongings and valuables, giving you peace of mind.</p>
                <div className="benefit-highlight">Valuables Protection</div>
              </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">03</div>
              <div className="benefit-content">
                <h3>Liability Coverage</h3>
                <p>Protection against third-party injury or property damage, covering legal liabilities.</p>
                <div className="benefit-highlight">Legal Protection</div>
              </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">04</div>
              <div className="benefit-content">
              <h3>Alternative Accommodation</h3>
                <p>Coverage for temporary housing if home becomes uninhabitable, ensuring you have a place to stay.</p>
                <div className="benefit-highlight">Temporary Housing</div>
              </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">05</div>
              <div className="benefit-content">
              <h3>Rebuilding Cost</h3>
                <p>Coverage based on reconstruction cost, not market value, ensuring full replacement.</p>
                <div className="benefit-highlight">Full Replacement Value</div>
              </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">06</div>
              <div className="benefit-content">
              <h3>Flexible Add-ons</h3>
                <p>Optional coverage for jewelry, electronics, and more, customizing your protection.</p>
                <div className="benefit-highlight">Customizable Coverage</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Redesigned */}
      <section className="cta-section-new">
        <div className="cta-background">
          <div className="cta-gradient"></div>
        </div>
        <div className="container-new">
          <div className="cta-content-new">
            <div className="cta-text">
              <h2>Ready to Protect Your Home?</h2>
              <p>Get a personalized housing insurance plan designed specifically for your unique property, belongings, and budget. Our expert advisors will guide you every step of the way.</p>
              <div className="cta-features">
                <div className="cta-feature-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Free Consultation</span>
                </div>
                <div className="cta-feature-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Customized Plans</span>
                </div>
                <div className="cta-feature-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Instant Quotes</span>
                </div>
              </div>
          </div>
            <button className="btn-cta-primary" onClick={() => setIsFormOpen(true)}>
              <span>Get Your Free Quote Now</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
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

export default HousingInsurance;
