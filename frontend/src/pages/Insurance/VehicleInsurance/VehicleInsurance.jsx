import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import InsuranceForm from '../../../components/InsuranceForm/InsuranceForm';
import './VehicleInsurance.css';

function VehicleInsurance() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="insurance-page vehicle-insurance-page">
      <Navbar />
      <InsuranceForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        insuranceType="Vehicle Insurance"
      />

      {/* Hero Section - Redesigned */}
      <section className="vehicle-hero-new">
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
              <span className="badge-icon">🚗</span>
              <span>Trusted by 25,000+ Drivers</span>
            </div>
            
            <h1 className="hero-title-new">
              <span className="title-line-1">Protect Your</span>
              <span className="title-line-2">
                <span className="gradient-text">Vehicle Today</span>
                <span className="title-accent"> Forever</span>
              </span>
            </h1>
            
            <p className="hero-description">
              Drive with confidence knowing your vehicle is protected. From accidents to theft—we ensure your car, bike, or commercial vehicle gets the best repair service without financial stress.
            </p>

            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">50%</div>
                <div className="stat-label">NCB Discount</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-number">7 Days</div>
                <div className="stat-label">Claim Settlement</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-number">1000+</div>
                <div className="stat-label">Network Garages</div>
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
                <div className="card-icon">🚙</div>
                <div>
                  <div className="card-title">Vehicle Shield Premium</div>
                  <div className="card-subtitle">Active Policy</div>
                </div>
              </div>
              <div className="card-coverage">
                <div className="coverage-amount">₹8.5 Lakhs</div>
                <div className="coverage-label">Coverage Amount</div>
                  </div>
              <div className="card-details">
                <div className="detail-item">
                  <span className="detail-label">Premium</span>
                  <span className="detail-value">₹15,200/year</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">NCB</span>
                  <span className="detail-value">50% Discount</span>
                </div>
              </div>
              <div className="card-benefits">
                <div className="benefit-tag">Comprehensive</div>
                <div className="benefit-tag">Roadside Assist</div>
                <div className="benefit-tag">Cashless</div>
              </div>
            </div>
            <div className="floating-elements">
              <div className="float-element float-1">✓ Cashless Repairs</div>
              <div className="float-element float-2">✓ 24/7 Roadside Help</div>
              <div className="float-element float-3">✓ Quick Claims</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="why-choose-section">
        <div className="container-new">
          <div className="section-intro">
            <span className="section-label">Why Vehicle Insurance?</span>
            <h2 className="section-title-new">Your Vehicle's Complete Protection</h2>
            <p className="section-description">
              Vehicle insurance isn't just about accidents—it's about ensuring your vehicle gets the best repair service without financial burden, keeping you on the road.
            </p>
          </div>

          <div className="features-grid-new">
            <div className="feature-card-new">
              <div className="feature-icon-wrapper">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3>Comprehensive Coverage</h3>
              <p>Protection for own damage, third-party liability, and personal accident—complete peace of mind.</p>
              </div>

            <div className="feature-card-new">
              <div className="feature-icon-wrapper">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3>Quick Claims</h3>
              <p>Fast and hassle-free claim settlement—get back on the road quickly.</p>
              </div>

            <div className="feature-card-new">
              <div className="feature-icon-wrapper">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              <h3>No Claim Bonus</h3>
              <p>Get up to 50% discount on renewal for claim-free years—reward for safe driving.</p>
            </div>

            <div className="feature-card-new">
              <div className="feature-icon-wrapper">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3>24/7 Roadside Assistance</h3>
              <p>Help available anytime, anywhere for breakdowns, flat tires, and more.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section - Redesigned */}
      <section className="benefits-section-new">
        <div className="container-new">
          <div className="benefits-header">
            <h2 className="benefits-title">Comprehensive Protection for Every Need</h2>
            <p className="benefits-subtitle">Choose the coverage that matches your vehicle's unique requirements</p>
          </div>

          <div className="benefits-grid-new">
            <div className="benefit-card-new">
              <div className="benefit-number">01</div>
              <div className="benefit-content">
              <h3>Own Damage Cover</h3>
                <p>Protection against accidents, theft, fire, and natural calamities ensuring your vehicle is fully protected.</p>
                <div className="benefit-highlight">Complete Vehicle Protection</div>
              </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">02</div>
              <div className="benefit-content">
              <h3>Third-Party Liability</h3>
                <p>Coverage for damages caused to other vehicles or property, protecting you from legal and financial liabilities.</p>
                <div className="benefit-highlight">Legal Protection</div>
              </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">03</div>
              <div className="benefit-content">
              <h3>Personal Accident</h3>
                <p>Coverage for driver and passengers in case of accidents, ensuring medical expenses are covered.</p>
                <div className="benefit-highlight">Up to ₹15 Lakhs</div>
            </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">04</div>
              <div className="benefit-content">
              <h3>Cashless Repairs</h3>
                <p>Get repairs done at network garages without paying upfront, making the process seamless and convenient.</p>
                <div className="benefit-highlight">1000+ Network Garages</div>
              </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">05</div>
              <div className="benefit-content">
              <h3>Roadside Assistance</h3>
                <p>24/7 help for breakdowns, flat tires, battery issues, fuel delivery, and more—never stranded.</p>
                <div className="benefit-highlight">24/7 Support</div>
              </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">06</div>
              <div className="benefit-content">
              <h3>No Claim Bonus</h3>
                <p>Get discounts on renewal for claim-free years, rewarding safe driving with reduced premiums.</p>
                <div className="benefit-highlight">Up to 50% Discount</div>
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
              <h2>Ready to Protect Your Vehicle?</h2>
              <p>Get a personalized vehicle insurance plan designed specifically for your unique vehicle, usage, and budget. Our expert advisors will guide you every step of the way.</p>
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

export default VehicleInsurance;
