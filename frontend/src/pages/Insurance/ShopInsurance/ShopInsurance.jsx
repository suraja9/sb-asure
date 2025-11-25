import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import InsuranceForm from '../../../components/InsuranceForm/InsuranceForm';
import './ShopInsurance.css';

function ShopInsurance() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="insurance-page shop-insurance-page">
      <Navbar />
      <InsuranceForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        insuranceType="Shop Insurance"
      />

      {/* Hero Section - Redesigned */}
      <section className="shop-hero-new">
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
              <span className="badge-icon">🏪</span>
              <span>Trusted by 8,000+ Retailers</span>
            </div>
            
            <h1 className="hero-title-new">
              <span className="title-line-1">Protect Your</span>
              <span className="title-line-2">
                <span className="gradient-text">Retail Business</span>
                <span className="title-accent"> Forever</span>
              </span>
            </h1>
            
            <p className="hero-description">
              Keep your business running smoothly. From fire and theft to liability and business interruption—we've got you covered with comprehensive protection for your shop, inventory, and operations.
            </p>

            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Stock Coverage</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-number">12 Days</div>
                <div className="stat-label">Claim Settlement</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Support</div>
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
                <div className="card-icon">🛒</div>
                <div>
                  <div className="card-title">Shop Shield Premium</div>
                  <div className="card-subtitle">Active Policy</div>
                </div>
              </div>
              <div className="card-coverage">
                <div className="coverage-amount">₹75 Lakhs</div>
                <div className="coverage-label">Coverage Amount</div>
                  </div>
              <div className="card-details">
                <div className="detail-item">
                  <span className="detail-label">Premium</span>
                  <span className="detail-value">₹35,000/year</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Business</span>
                  <span className="detail-value">Retail</span>
                </div>
              </div>
              <div className="card-benefits">
                <div className="benefit-tag">Stock & Inventory</div>
                <div className="benefit-tag">Liability Cover</div>
                <div className="benefit-tag">Business Interruption</div>
              </div>
            </div>
            <div className="floating-elements">
              <div className="float-element float-1">✓ Fast Claims</div>
              <div className="float-element float-2">✓ 100% Stock Cover</div>
              <div className="float-element float-3">✓ 24/7 Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="why-choose-section">
        <div className="container-new">
          <div className="section-intro">
            <span className="section-label">Why Shop Insurance?</span>
            <h2 className="section-title-new">Your Retail Business's Complete Protection</h2>
            <p className="section-description">
              Shop insurance isn't just about risks—it's about business continuity. It's about ensuring your retail business continues smoothly even during unexpected events.
            </p>
          </div>

          <div className="features-grid-new">
            <div className="feature-card-new">
              <div className="feature-icon-wrapper">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
              <h3>Stock Protection</h3>
              <p>Coverage for inventory and merchandise—protect your valuable stock.</p>
              </div>

            <div className="feature-card-new">
              <div className="feature-icon-wrapper">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3>Premises Coverage</h3>
              <p>Protection for shop structure and fixtures—secure your business space.</p>
              </div>

            <div className="feature-card-new">
              <div className="feature-icon-wrapper">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              <h3>Business Interruption</h3>
              <p>Coverage for loss of business income—keep operations running.</p>
            </div>

            <div className="feature-card-new">
              <div className="feature-icon-wrapper">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3>Public Liability</h3>
              <p>Coverage for third-party claims—protect against customer injuries.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section - Redesigned */}
      <section className="benefits-section-new">
        <div className="container-new">
          <div className="benefits-header">
            <h2 className="benefits-title">Comprehensive Protection for Every Need</h2>
            <p className="benefits-subtitle">Choose the coverage that matches your shop's unique requirements</p>
          </div>

          <div className="benefits-grid-new">
            <div className="benefit-card-new">
              <div className="benefit-number">01</div>
              <div className="benefit-content">
              <h3>Stock & Inventory</h3>
                <p>Comprehensive coverage for your merchandise and inventory ensuring your stock is fully protected.</p>
                <div className="benefit-highlight">Complete Stock Protection</div>
              </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">02</div>
              <div className="benefit-content">
              <h3>Fire & Theft</h3>
                <p>Protection against fire, theft, and burglary, giving you peace of mind for your business.</p>
                <div className="benefit-highlight">Security Protection</div>
              </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">03</div>
              <div className="benefit-content">
                <h3>Public Liability</h3>
                <p>Coverage for third-party injury or property damage, covering legal liabilities.</p>
                <div className="benefit-highlight">Legal Protection</div>
              </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">04</div>
              <div className="benefit-content">
              <h3>Business Interruption</h3>
                <p>Coverage for loss of income during closure, ensuring your business continues even during disruptions.</p>
                <div className="benefit-highlight">Income Protection</div>
              </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">05</div>
              <div className="benefit-content">
              <h3>Fixtures & Fittings</h3>
                <p>Protection for shop fittings and equipment, ensuring your business infrastructure is covered.</p>
                <div className="benefit-highlight">Infrastructure Cover</div>
              </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">06</div>
              <div className="benefit-content">
              <h3>Cash in Transit</h3>
                <p>Coverage for cash and valuables during transport, protecting your business assets.</p>
                <div className="benefit-highlight">Cash Protection</div>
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
              <h2>Ready to Protect Your Shop?</h2>
              <p>Get a personalized shop insurance plan designed specifically for your unique business, inventory, and budget. Our expert advisors will guide you every step of the way.</p>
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

export default ShopInsurance;
