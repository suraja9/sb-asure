import { useState, useEffect } from 'react';
import './AboutUs.css';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import CTA from '../../components/CTA/CTA';

function AboutUs() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="about-us-page">
      <Navbar />
      
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-container">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            New & Innovative
          </div>
          <h1 className="about-hero-title">
            <span className="title-line-1">Building Financial</span>
            <span className="title-line-2">Confidence, One</span>
            <span className="title-line-3 gradient-text">Trust at a Time</span>
          </h1>
          <p className="about-hero-subtitle">
            We're a fresh, modern financial consultancy firm built for today's needs. 
            With innovative solutions and a client-first approach, we're here to help you navigate your financial journey with confidence.
          </p>
          <div className="hero-stats-preview">
            <div className="preview-stat">
              <div className="preview-number">100%</div>
              <div className="preview-label">Dedicated</div>
            </div>
            <div className="preview-stat">
              <div className="preview-number">24/7</div>
              <div className="preview-label">Support</div>
            </div>
            <div className="preview-stat">
              <div className="preview-number">50+</div>
              <div className="preview-label">Partners</div>
            </div>
          </div>
        </div>
        <div className="hero-wave-divider">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Story Section with Split Design */}
      <section className="story-section">
        <div className="story-container">
          <div className="story-left">
            <div className="story-label">Our Journey</div>
            <h2 className="story-title">
              From Vision to
              <span className="highlight-accent"> Reality</span>
            </h2>
            <div className="story-timeline">
              <div className="timeline-item">
                <div className="timeline-year">2024</div>
                <div className="timeline-content">
                  <h4>The Beginning</h4>
                  <p>Founded with a vision to make financial planning accessible and transparent for everyone</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">2024</div>
                <div className="timeline-content">
                  <h4>Building Partnerships</h4>
                  <p>Established relationships with leading insurers and banks to offer comprehensive solutions</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">2025</div>
                <div className="timeline-content">
                  <h4>Launch & Growth</h4>
                  <p>Launched our platform with modern tools and a commitment to exceptional service</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">Future</div>
                <div className="timeline-content">
                  <h4>Your Success</h4>
                  <p>Growing with our clients, building trust, and shaping the future of financial services</p>
                </div>
              </div>
            </div>
          </div>
          <div className="story-right">
            <div className="story-card-glass">
              <div className="story-card-content">
                <h3>Our Philosophy</h3>
                <p>
                  As a new company, we bring fresh perspectives and modern solutions to financial planning. 
                  We believe in making complex financial concepts accessible to everyone, regardless of their 
                  background or experience level.
                </p>
                <p>
                  Our approach combines industry expertise with innovative technology and personalized service, 
                  ensuring that every client receives solutions tailored to their unique circumstances and goals. 
                  We're building something special, and we want you to be part of our journey.
                </p>
                <div className="story-features">
                  <div className="story-feature">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Transparent Communication</span>
                  </div>
                  <div className="story-feature">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Data-Driven Decisions</span>
                  </div>
                  <div className="story-feature">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Long-Term Partnerships</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision with Creative Layout */}
      <section className="mission-vision-section">
        <div className="mv-container">
          <div className="mv-header">
            <div className="mv-label">Purpose Driven</div>
            <h2 className="mv-title">What Drives Us Forward</h2>
          </div>
          <div className="mv-cards-wrapper">
            <div className="mv-card mission-card-modern">
              <div className="mv-card-bg"></div>
              <div className="mv-card-content">
                <div className="mv-icon-wrapper">
                  <div className="mv-icon mission-icon-modern">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <h3 className="mv-card-title">Mission</h3>
                <p className="mv-card-text">
                  To empower every individual and business with transparent, unbiased financial guidance. 
                  As a new company, we're committed to building trust from day one and helping you achieve 
                  your financial goals with fresh perspectives and modern solutions.
                </p>
                <div className="mv-card-accent"></div>
              </div>
            </div>
            <div className="mv-card vision-card-modern">
              <div className="mv-card-bg"></div>
              <div className="mv-card-content">
                <div className="mv-icon-wrapper">
                  <div className="mv-icon vision-icon-modern">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                </div>
                <h3 className="mv-card-title">Vision</h3>
                <p className="mv-card-text">
                  To grow into the most trusted financial consultancy firm, recognized for our innovation, 
                  integrity, and unwavering commitment to client success. We're building our reputation 
                  one satisfied client at a time.
                </p>
                <div className="mv-card-accent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values with Unique Grid */}
      <section className="values-section-modern">
        <div className="values-container">
          <div className="values-header">
            <div className="values-label">Our Foundation</div>
            <h2 className="values-title">Core Values That Define Us</h2>
            <p className="values-subtitle">The principles that guide every decision, every interaction, and every solution we deliver</p>
          </div>
          <div className="values-grid-modern">
            {[
              { icon: 'shield', title: 'Trust & Integrity', desc: 'Building lasting relationships through honesty and ethical practices', color: '#2196F3' },
              { icon: 'users', title: 'Client-Centric', desc: 'Your success is our priority. We listen, understand, and deliver.', color: '#4CAF50' },
              { icon: 'star', title: 'Excellence', desc: 'Striving for perfection in every service we provide', color: '#2196F3' },
              { icon: 'book', title: 'Knowledge', desc: 'Continuous learning to provide cutting-edge financial advice', color: '#4CAF50' },
              { icon: 'handshake', title: 'Partnership', desc: 'Collaborative approach treating clients as true partners', color: '#2196F3' },
              { icon: 'lightbulb', title: 'Innovation', desc: 'Embracing technology to simplify and enhance experiences', color: '#4CAF50' }
            ].map((value, index) => (
              <div key={index} className="value-card-modern" style={{ '--accent-color': value.color }}>
                <div className="value-card-inner">
                  <div className="value-icon-modern">
                    {value.icon === 'shield' && (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    )}
                    {value.icon === 'users' && (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    )}
                    {value.icon === 'star' && (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                      </svg>
                    )}
                    {value.icon === 'book' && (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    )}
                    {value.icon === 'handshake' && (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    )}
                    {value.icon === 'lightbulb' && (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    )}
                  </div>
                  <h4 className="value-title-modern">{value.title}</h4>
                  <p className="value-desc-modern">{value.desc}</p>
                </div>
                <div className="value-card-glow"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics with Animated Numbers */}
      <section className="stats-section-modern">
        <div className="stats-container">
          <div className="stats-header">
            <h2 className="stats-title">What We Offer</h2>
            <p className="stats-subtitle">Our commitment to excellence and innovation</p>
          </div>
          <div className="stats-grid-modern">
            {[
              { number: '50+', label: 'Partner Companies', desc: 'Leading insurers & banks', icon: 'building' },
              { number: '100%', label: 'Client Focused', desc: 'Your success is our priority', icon: 'users' },
              { number: '24/7', label: 'Support Available', desc: 'Always here when you need us', icon: 'clock' },
              { number: '100%', label: 'Transparent', desc: 'No hidden fees or surprises', icon: 'star' },
              { number: 'Fast', label: 'Quick Service', desc: 'Streamlined processes', icon: 'bolt' },
              { number: 'New', label: 'Modern Approach', desc: 'Fresh perspectives & innovation', icon: 'lightbulb' }
            ].map((stat, index) => (
              <div key={index} className="stat-card-modern">
                <div className="stat-icon-modern">
                  {stat.icon === 'calendar' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  )}
                  {stat.icon === 'users' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  )}
                  {stat.icon === 'badge' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  )}
                  {stat.icon === 'building' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  )}
                  {stat.icon === 'star' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  )}
                  {stat.icon === 'clock' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                  {stat.icon === 'bolt' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  )}
                  {stat.icon === 'lightbulb' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  )}
                </div>
                <div className="stat-number-modern">{stat.number}</div>
                <div className="stat-label-modern">{stat.label}</div>
                <div className="stat-desc-modern">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us with Modern Cards */}
      <section className="why-choose-section-modern">
        <div className="why-choose-container">
          <div className="why-choose-header">
            <div className="why-choose-label">Why TRUSTWell</div>
            <h2 className="why-choose-title">What Sets Us Apart</h2>
            <p className="why-choose-subtitle">Experience the difference of working with a team that truly cares about your financial success</p>
          </div>
          <div className="why-choose-grid-modern">
            {[
              { title: 'Unbiased Advice', desc: 'We work with multiple providers, ensuring you get the best options without any bias', icon: 'shield-check' },
              { title: 'Expert Knowledge', desc: 'Our certified advisors stay updated with the latest industry trends and regulations', icon: 'academic-cap' },
              { title: 'Fast & Efficient', desc: 'Streamlined processes and digital tools for faster quotes and approvals', icon: 'bolt' },
              { title: 'Personalized Service', desc: 'Every client is unique. We customize solutions to your specific needs', icon: 'user-circle' },
              { title: 'Ongoing Support', desc: 'Continuous support for claims, renewals, and updates throughout your journey', icon: 'heart' },
              { title: 'Transparent Pricing', desc: 'No hidden fees. Complete transparency about costs and commissions', icon: 'currency-dollar' }
            ].map((item, index) => (
              <div key={index} className="why-choose-card-modern">
                <div className="why-choose-card-icon">
                  {item.icon === 'shield-check' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  )}
                  {item.icon === 'academic-cap' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14v9M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    </svg>
                  )}
                  {item.icon === 'bolt' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  )}
                  {item.icon === 'user-circle' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                  {item.icon === 'heart' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  )}
                  {item.icon === 'currency-dollar' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </div>
                <h4 className="why-choose-card-title">{item.title}</h4>
                <p className="why-choose-card-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTA />
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default AboutUs;
