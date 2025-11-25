import { useState } from 'react';
import './ContactUs.css';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';

function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [focusedField, setFocusedField] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFocus = (fieldName) => {
    setFocusedField(fieldName);
  };

  const handleBlur = () => {
    setFocusedField('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 1500);
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="contact-us-page">
      <Navbar />
      
      {/* Hero Section with Split Layout */}
      <section className="contact-hero">
        <div className="hero-background-gradient"></div>
        <div className="hero-floating-shapes">
          <div className="floating-shape shape-1"></div>
          <div className="floating-shape shape-2"></div>
          <div className="floating-shape shape-3"></div>
        </div>
        <div className="contact-hero-container">
          <div className="hero-split-layout">
            <div className="hero-content-left">
              <h1 className="contact-hero-title">Get in Touch With SB Assure</h1>
                <p className="contact-hero-subtitle">
                Your trusted partner for insurance, investments & financial planning.
              </p>
            </div>
            <div className="hero-illustration-right">
              <div className="illustration-container">
                <div className="illustration-main">
                  <div className="illustration-person">
                    <svg viewBox="0 0 200 200" fill="none">
                      <circle cx="100" cy="80" r="30" fill="url(#personGradient)"/>
                      <path d="M70 140 Q100 120 130 140" stroke="url(#personGradient)" strokeWidth="8" fill="none"/>
                      <circle cx="85" cy="75" r="3" fill="#fff"/>
                      <circle cx="115" cy="75" r="3" fill="#fff"/>
                      <path d="M85 90 Q100 95 115 90" stroke="#fff" strokeWidth="2" fill="none"/>
                    </svg>
                    <defs>
                      <linearGradient id="personGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#2196F3"/>
                        <stop offset="100%" stopColor="#1976D2"/>
                      </linearGradient>
                    </defs>
                  </div>
                  <div className="illustration-icons">
                    <div className="icon-float icon-1">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="icon-float icon-2">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div className="icon-float icon-3">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Glassmorphism Contact Cards */}
      <section className="contact-options-section">
        <div className="contact-options-container">
          <div className="contact-options-grid">
            {/* Call Support Card */}
            <div className="glass-card call-card">
              <div className="glass-card-glow"></div>
              <div className="option-icon-wrapper call-icon">
                <div className="icon-glow"></div>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="option-title">Call Support</h3>
              <p className="option-phone">+91 XXXXXXXXXX</p>
              <p className="option-description">Talk directly with a financial advisor.</p>
              </div>

            {/* WhatsApp Support Card */}
            <div className="glass-card whatsapp-card">
              <div className="glass-card-glow"></div>
              <div className="option-icon-wrapper whatsapp-icon">
                <div className="icon-glow"></div>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="option-title">WhatsApp Chat</h3>
              <p className="option-description">Fast responses during working hours.</p>
              <a href="https://wa.me/91XXXXXXXXXX" className="whatsapp-button" target="_blank" rel="noopener noreferrer">
                <svg fill="currentColor" viewBox="0 0 24 24" width="20" height="20">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.77.966-.94 1.164-.17.199-.34.223-.63.075-.29-.15-1.223-.451-2.33-1.437-.861-.767-1.44-1.715-1.609-2.003-.17-.29-.018-.448.128-.592.13-.13.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Chat Now
              </a>
            </div>

            {/* Online Advisory Location Card */}
            <div className="glass-card location-card">
              <div className="glass-card-glow"></div>
              <div className="option-icon-wrapper location-icon">
                <div className="icon-glow"></div>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="option-title">Online Advisory</h3>
              <p className="option-description">Based in Assam • Serving PAN India</p>
            </div>
          </div>
        </div>
      </section>

      {/* Split Layout Contact Form */}
      <section className="contact-form-section">
        <div className="form-section-container">
          <div className="form-split-layout">
            <div className="form-illustration-left">
              <div className="form-illustration-wrapper">
                <div className="workspace-illustration">
                  <div className="workspace-desk">
                    <div className="workspace-screen">
                      <div className="screen-content">
                        <div className="screen-line"></div>
                        <div className="screen-line short"></div>
                        <div className="screen-line"></div>
                      </div>
                    </div>
                    <div className="workspace-documents">
                      <div className="doc doc-1"></div>
                      <div className="doc doc-2"></div>
                    </div>
          </div>
                  <div className="workspace-icons">
                    <div className="workspace-icon icon-chart">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
                    <div className="workspace-icon icon-shield">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
        </div>
                </div>
              </div>
            </div>
            <div className="form-content-right">
              <div className="form-wrapper">
                <h2 className="form-section-title">Send Us a Message</h2>
              <form className="contact-form" onSubmit={handleSubmit}>
                {submitStatus === 'success' && (
                  <div className="success-alert">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <div>
                      <h4>Message Sent Successfully!</h4>
                      <p>We've received your message and will get back to you soon.</p>
                    </div>
                  </div>
                )}

                <div className="form-row">
                    <div className={`form-group ${focusedField === 'name' || formData.name ? 'focused' : ''}`}>
                      <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => handleFocus('name')}
                      onBlur={handleBlur}
                      required
                    />
                  </div>

                    <div className={`form-group ${focusedField === 'phone' || formData.phone ? 'focused' : ''}`}>
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onFocus={() => handleFocus('phone')}
                        onBlur={handleBlur}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group full-width">
                    <div className={`form-group-inner ${focusedField === 'email' || formData.email ? 'focused' : ''}`}>
                      <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => handleFocus('email')}
                      onBlur={handleBlur}
                      required
                    />
                  </div>
                </div>

                  <div className="form-group full-width">
                    <div className={`form-group-inner ${focusedField === 'service' || formData.service ? 'focused' : ''}`}>
                      <label htmlFor="service">Service Type</label>
                    <select
                        id="service"
                        name="service"
                        value={formData.service}
                      onChange={handleChange}
                        onFocus={() => handleFocus('service')}
                      onBlur={handleBlur}
                      required
                    >
                        <option value="">Select a service</option>
                        <option value="insurance">Insurance</option>
                        <option value="investment">Investment</option>
                        <option value="loan">Loan Assistance</option>
                      <option value="financial-planning">Financial Planning</option>
                    </select>
                  </div>
                </div>

                  <div className="form-group full-width">
                    <div className={`form-group-inner ${focusedField === 'message' || formData.message ? 'focused' : ''}`}>
                      <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => handleFocus('message')}
                    onBlur={handleBlur}
                    required
                    rows="6"
                  ></textarea>
                    </div>
                </div>

                <button 
                  type="submit" 
                    className="submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="button-spinner"></span>
                        Sending...
                    </>
                  ) : (
                      <>
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                        Send Message
                      </>
                  )}
                </button>
              </form>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Contact Us - Icon Grid */}
      <section className="trust-section">
        <div className="trust-container">
          <h2 className="trust-title">Why Contact Us</h2>
          <div className="trust-grid">
            <div className="trust-card">
              <div className="trust-card-bg"></div>
              <div className="trust-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3>Personalized financial advice</h3>
            </div>
            <div className="trust-card">
              <div className="trust-card-bg"></div>
              <div className="trust-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3>Best insurance + investment options</h3>
            </div>
            <div className="trust-card">
              <div className="trust-card-bg"></div>
              <div className="trust-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3>No-cost consultation</h3>
            </div>
            <div className="trust-card">
              <div className="trust-card-bg"></div>
              <div className="trust-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3>Fast, transparent support</h3>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="faq-container">
          <h2 className="faq-title">Frequently Asked Questions</h2>
          <div className="faq-list">
            <div className={`faq-item ${openFaq === 0 ? 'open' : ''}`}>
              <button className="faq-question" onClick={() => toggleFaq(0)}>
                <span>How fast do you reply?</span>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
              </button>
              <div className="faq-answer">
                <p>We typically respond within 24 hours during business days. For urgent matters, please call us directly.</p>
              </div>
            </div>

            <div className={`faq-item ${openFaq === 1 ? 'open' : ''}`}>
              <button className="faq-question" onClick={() => toggleFaq(1)}>
                <span>Do you offer free consultation?</span>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
              </button>
              <div className="faq-answer">
                <p>Yes, we offer completely free consultation calls to help you understand your financial options without any obligation.</p>
              </div>
            </div>

            <div className={`faq-item ${openFaq === 2 ? 'open' : ''}`}>
              <button className="faq-question" onClick={() => toggleFaq(2)}>
                <span>Is it safe to share my details?</span>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
              </button>
              <div className="faq-answer">
                <p>Absolutely. We use industry-standard encryption and follow strict privacy policies. Your information is secure and confidential.</p>
              </div>
            </div>

            <div className={`faq-item ${openFaq === 3 ? 'open' : ''}`}>
              <button className="faq-question" onClick={() => toggleFaq(3)}>
                <span>Are you available PAN India?</span>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
              </button>
              <div className="faq-answer">
                <p>Yes, our online advisory services are available across PAN India. We're based in Assam but serve clients nationwide.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default ContactUs;
