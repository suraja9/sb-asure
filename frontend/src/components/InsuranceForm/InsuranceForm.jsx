import { useState } from 'react';
import './InsuranceForm.css';

function InsuranceForm({ isOpen, onClose, insuranceType }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    coverage: '',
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
        coverage: '',
        message: ''
      });
      setTimeout(() => {
        setSubmitStatus(null);
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <div className="insurance-form-overlay" onClick={onClose}>
      <div className="insurance-form-modal" onClick={(e) => e.stopPropagation()}>
        <button className="form-close-btn" onClick={onClose}>
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="form-header">
          <h2>Get {insuranceType} Quote</h2>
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

        <form className="insurance-form" onSubmit={handleSubmit}>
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
              <label htmlFor="coverage">Coverage Amount *</label>
              <select
                id="coverage"
                name="coverage"
                value={formData.coverage}
                onChange={handleChange}
                required
              >
                <option value="">Select coverage</option>
                <option value="basic">Basic Coverage</option>
                <option value="standard">Standard Coverage</option>
                <option value="premium">Premium Coverage</option>
                <option value="custom">Custom Amount</option>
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
              placeholder="Tell us about your specific requirements..."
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

export default InsuranceForm;

