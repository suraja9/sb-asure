import { useState } from 'react';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import InsuranceForm from '../../../components/InsuranceForm/InsuranceForm';
import './PetInsurance.css';

function PetInsurance() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="insurance-page pet-insurance-page">
      <Navbar />
      <InsuranceForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        insuranceType="Pet Insurance"
      />

      {/* Hero Section - Redesigned */}
      <section className="pet-hero-new">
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
              <span className="badge-icon">🐾</span>
              <span>Trusted by 20,000+ Pet Parents</span>
            </div>
            
            <h1 className="hero-title-new">
              <span className="title-line-1">Protect Your</span>
              <span className="title-line-2">
                <span className="gradient-text">Furry Friends</span>
                <span className="title-accent"> Forever</span>
              </span>
            </h1>
            
            <p className="hero-description">
              Give your pets the care they deserve. From accidents to illnesses—we ensure your beloved pets get the best veterinary care without financial stress.
            </p>

            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Emergency Care</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-number">7 Days</div>
                <div className="stat-label">Claim Processing</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Vet Coverage</div>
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
                <div className="card-icon">🐕</div>
                <div>
                  <div className="card-title">Pet Care Premium</div>
                  <div className="card-subtitle">Active Policy</div>
                </div>
              </div>
              <div className="card-coverage">
                <div className="coverage-amount">₹2.5 Lakhs</div>
                <div className="coverage-label">Coverage Amount</div>
                  </div>
              <div className="card-details">
                <div className="detail-item">
                  <span className="detail-label">Premium</span>
                  <span className="detail-value">₹8,500/year</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Pet</span>
                  <span className="detail-value">Dog</span>
                </div>
              </div>
              <div className="card-benefits">
                <div className="benefit-tag">Accident Cover</div>
                <div className="benefit-tag">Illness Protection</div>
                <div className="benefit-tag">Preventive Care</div>
              </div>
            </div>
            <div className="floating-elements">
              <div className="float-element float-1">✓ 24/7 Emergency</div>
              <div className="float-element float-2">✓ All Pet Types</div>
              <div className="float-element float-3">✓ Quick Claims</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="why-choose-section">
        <div className="container-new">
          <div className="section-intro">
            <span className="section-label">Why Pet Insurance?</span>
            <h2 className="section-title-new">Your Pet's Complete Protection</h2>
            <p className="section-description">
              Pet insurance isn't just about illness—it's about ensuring your furry family members get the best care without financial burden.
            </p>
          </div>

          <div className="features-grid-new">
            <div className="feature-card-new">
              <div className="feature-icon-wrapper">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Veterinary Coverage</h3>
              <p>Coverage for vet visits and treatments—give your pet the best care.</p>
              </div>

            <div className="feature-card-new">
              <div className="feature-icon-wrapper">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Emergency Care</h3>
              <p>24/7 emergency treatment coverage—help when you need it most.</p>
              </div>

            <div className="feature-card-new">
              <div className="feature-icon-wrapper">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3>Quick Claims</h3>
              <p>Fast and easy claim processing—focus on your pet's recovery.</p>
            </div>

            <div className="feature-card-new">
              <div className="feature-icon-wrapper">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3>All Pet Types</h3>
              <p>Coverage for dogs, cats, and other pets—protect all your furry friends.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section - Redesigned */}
      <section className="benefits-section-new">
        <div className="container-new">
          <div className="benefits-header">
            <h2 className="benefits-title">Comprehensive Protection for Every Need</h2>
            <p className="benefits-subtitle">Choose the coverage that matches your pet's unique requirements</p>
          </div>

          <div className="benefits-grid-new">
            <div className="benefit-card-new">
              <div className="benefit-number">01</div>
              <div className="benefit-content">
              <h3>Accident Coverage</h3>
                <p>Protection for injuries and accidents ensuring your pet gets immediate medical attention.</p>
                <div className="benefit-highlight">Immediate Care</div>
              </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">02</div>
              <div className="benefit-content">
              <h3>Illness Protection</h3>
                <p>Coverage for diseases and chronic conditions, ensuring comprehensive health protection.</p>
                <div className="benefit-highlight">Complete Health Cover</div>
              </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">03</div>
              <div className="benefit-content">
              <h3>Surgery Coverage</h3>
                <p>Protection for surgical procedures, covering expensive operations and treatments.</p>
                <div className="benefit-highlight">Surgical Protection</div>
              </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">04</div>
              <div className="benefit-content">
              <h3>Medication Costs</h3>
                <p>Coverage for prescription medications, ensuring your pet gets necessary treatments.</p>
                <div className="benefit-highlight">Prescription Coverage</div>
              </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">05</div>
              <div className="benefit-content">
              <h3>Preventive Care</h3>
                <p>Coverage for vaccinations and check-ups, keeping your pet healthy and happy.</p>
                <div className="benefit-highlight">Wellness Coverage</div>
              </div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-number">06</div>
              <div className="benefit-content">
              <h3>Multiple Pets</h3>
                <p>Discounts for insuring multiple pets, making it affordable for pet families.</p>
                <div className="benefit-highlight">Multi-Pet Discount</div>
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
              <h2>Ready to Protect Your Pet?</h2>
              <p>Get a personalized pet insurance plan designed specifically for your unique pet, breed, and budget. Our expert advisors will guide you every step of the way.</p>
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

export default PetInsurance;
