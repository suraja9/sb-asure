import { useState } from 'react';
import './InvestmentForm.css';

function InvestmentForm({ isOpen, onClose, investmentType }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    investmentAmount: '',
    investmentHorizon: '',
    riskProfile: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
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
        age: '',
        investmentAmount: '',
        investmentHorizon: '',
        riskProfile: '',
        message: ''
      });
      setTimeout(() => {
        setSubmitStatus(null);
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <div className="investment-form-overlay" onClick={onClose}>
      <div className="investment-form-modal" onClick={(e) => e.stopPropagation()}>
        <button className="form-close-btn" onClick={onClose}>
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="form-header">
          <h2>Get {investmentType} Consultation</h2>
          <p>Fill out the form below and our expert will get back to you soon</p>
        </div>

        {submitStatus === 'success' && (
          <div className="form-success-message">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Request submitted successfully!</span>
          </div>
        )}

        <form className="investment-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="Enter your phone number"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email address"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="age">Age *</label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                required
                min="18"
                max="100"
                placeholder="Your age"
              />
            </div>

            <div className="form-group">
              <label htmlFor="investmentAmount">Investment Amount *</label>
              <select
                id="investmentAmount"
                name="investmentAmount"
                value={formData.investmentAmount}
                onChange={handleChange}
                required
              >
                <option value="">Select amount</option>
                <option value="upto-1lakh">Up to ₹1 Lakh</option>
                <option value="1-5lakh">₹1 Lakh - ₹5 Lakh</option>
                <option value="5-10lakh">₹5 Lakh - ₹10 Lakh</option>
                <option value="10-25lakh">₹10 Lakh - ₹25 Lakh</option>
                <option value="25-50lakh">₹25 Lakh - ₹50 Lakh</option>
                <option value="above-50lakh">Above ₹50 Lakh</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="investmentHorizon">Investment Horizon *</label>
              <select
                id="investmentHorizon"
                name="investmentHorizon"
                value={formData.investmentHorizon}
                onChange={handleChange}
                required
              >
                <option value="">Select horizon</option>
                <option value="short">Short Term (1-3 years)</option>
                <option value="medium">Medium Term (3-5 years)</option>
                <option value="long">Long Term (5+ years)</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="riskProfile">Risk Profile *</label>
              <select
                id="riskProfile"
                name="riskProfile"
                value={formData.riskProfile}
                onChange={handleChange}
                required
              >
                <option value="">Select risk profile</option>
                <option value="conservative">Conservative</option>
                <option value="moderate">Moderate</option>
                <option value="aggressive">Aggressive</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Additional Details</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              placeholder="Tell us about your investment goals and requirements..."
            ></textarea>
          </div>

          <button type="submit" className="form-submit-btn" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <span className="button-spinner"></span>
                Submitting...
              </>
            ) : (
              <>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                Submit Request
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default InvestmentForm;

