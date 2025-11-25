import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        {/* Main Content */}
        <div className="hero-content-wrapper">
          <div className="hero-content">
            <h1 className="hero-title">
              Protect What <span className="highlight-box">Matters</span> Most with Smarter <span className="highlight-box">Financial</span> Solutions
            </h1>
            <p className="hero-subtitle">
              Reliable insurance, flexible loans, and expert financial guidance — everything you need to secure your family, assets, and future.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary">Get a Free Quote</button>
              <button
                className="btn-secondary"
                style={{
                  backgroundColor: "#2196F3",
                  color: "#fff",
                  boxShadow: "0 2px 8px rgba(33, 150, 243, 0.3)"
                }}
              >
                Talk to an Advisor
              </button>
            </div>
            <p className="hero-trust-points">
              Trusted by 10,000+ families • Fast claim support • Certified financial advisors
            </p>
          </div>
        </div>
      </div>

      {/* Diagonal Ribbons with Company Logos */}
      <div className="company-ribbons">
        <div className="ribbon ribbon-green">
          <div className="ribbon-content ribbon-content-1">
            <span className="logo-item">INTERCOM</span>
            <span className="logo-item">Dropbox</span>
            <span className="logo-item">N Notion</span>
            <span className="logo-item">mailchimp</span>
            <span className="logo-item">Square</span>
            <span className="logo-item">GitHub</span>
            <span className="logo-item">INTERCOM</span>
            <span className="logo-item">Dropbox</span>
            <span className="logo-item">N Notion</span>
            <span className="logo-item">mailchimp</span>
            <span className="logo-item">Square</span>
            <span className="logo-item">GitHub</span>
            <span className="logo-item">INTERCOM</span>
            <span className="logo-item">Dropbox</span>
            <span className="logo-item">N Notion</span>
            <span className="logo-item">mailchimp</span>
            <span className="logo-item">Square</span>
            <span className="logo-item">GitHub</span>
          </div>
        </div>
        <div className="ribbon ribbon-blue">
          <div className="ribbon-content ribbon-content-2">
            <span className="logo-item">mailchimp</span>
            <span className="logo-item">N Notion</span>
            <span className="logo-item">Dropbox</span>
            <span className="logo-item">Square</span>
            <span className="logo-item">GitHub</span>
            <span className="logo-item">INTERCOM</span>
            <span className="logo-item">N Notion</span>
            <span className="logo-item">mailchimp</span>
            <span className="logo-item">N Notion</span>
            <span className="logo-item">Dropbox</span>
            <span className="logo-item">Square</span>
            <span className="logo-item">GitHub</span>
            <span className="logo-item">INTERCOM</span>
            <span className="logo-item">N Notion</span>
            <span className="logo-item">mailchimp</span>
            <span className="logo-item">N Notion</span>
            <span className="logo-item">Dropbox</span>
            <span className="logo-item">Square</span>
            <span className="logo-item">GitHub</span>
            <span className="logo-item">INTERCOM</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

