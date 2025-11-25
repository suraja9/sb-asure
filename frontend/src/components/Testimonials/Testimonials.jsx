import { useState, useEffect } from 'react';
import './Testimonials.css';

const testimonials = [
  {
    text: "The team helped me find the perfect health insurance plan for my family. Their unbiased recommendations saved me thousands while ensuring comprehensive coverage. Highly recommend!",
    name: "Rajesh Kumar",
    role: "Business Owner",
    avatar: "RK",
    avatarColor: "blue"
  },
  {
    text: "Got my home loan approved in record time with the best interest rate. The loan assistance team was professional and guided me through every step. Made buying my dream home so much easier!",
    name: "Priya Mehta",
    role: "Software Engineer",
    avatar: "PM",
    avatarColor: "green"
  },
  {
    text: "Started my SIP journey with their guidance. The investment risk profile tool helped me understand my risk appetite, and now I'm building wealth systematically. Great financial planning support!",
    name: "Amit Sharma",
    role: "Investment Advisor",
    avatar: "AS",
    avatarColor: "purple"
  },
  {
    text: "Excellent service for vehicle insurance! The claim process was smooth and hassle-free. The team was responsive and helped me get my claim settled quickly. Highly satisfied with their professionalism.",
    name: "Sunita Kapoor",
    role: "Marketing Manager",
    avatar: "SK",
    avatarColor: "orange"
  },
  {
    text: "The NPS guidance was outstanding! They explained everything clearly and helped me set up my retirement plan. Now I feel confident about my financial future. Thank you for the personalized advice!",
    name: "Vikram Patel",
    role: "Senior Consultant",
    avatar: "VP",
    avatarColor: "indigo"
  }
];

function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Calculate visible testimonials based on screen size
  const getVisibleCount = () => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 768 ? 1 : 3;
    }
    return 3;
  };

  const [visibleCount, setVisibleCount] = useState(getVisibleCount());
  
  // Update visible count on resize
  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCount());
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - visibleCount);
  
  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const cardWidthPercentage = 100 / visibleCount;
  const translateX = -(currentIndex * cardWidthPercentage);

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <p className="testimonials-subtitle">TESTIMONIALS</p>
          <h2 className="testimonials-title">What Our Clients Say</h2>
          <p className="testimonials-description">
            Real feedback from families and businesses we've helped
          </p>
        </div>
        
        <div className="testimonials-carousel-wrapper">
          <button 
            className="testimonial-nav-btn testimonial-nav-prev"
            onClick={goToPrevious}
            aria-label="Previous testimonial"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>

          <div className="testimonials-carousel">
            <div 
              className="testimonials-track"
              style={{ 
                transform: `translateX(${translateX}%)`
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div 
                  key={index}
                  className="testimonial-card"
                  style={{ 
                    minWidth: `${cardWidthPercentage}%`,
                    flex: `0 0 ${cardWidthPercentage}%`
                  }}
                >
                  <div className="testimonial-quote-icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.984zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                    </svg>
                  </div>
                  <p className="testimonial-text">
                    "{testimonial.text}"
                  </p>
                  <div className="testimonial-rating">
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                  </div>
                  <div className="testimonial-author">
                    <div className={`testimonial-avatar testimonial-avatar-${testimonial.avatarColor}`}>
                      <span>{testimonial.avatar}</span>
                    </div>
                    <div className="testimonial-author-info">
                      <h4 className="testimonial-author-name">{testimonial.name}</h4>
                      <p className="testimonial-author-role">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button 
            className="testimonial-nav-btn testimonial-nav-next"
            onClick={goToNext}
            aria-label="Next testimonial"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        </div>

        <div className="testimonials-pagination">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              className={`testimonial-dot ${currentIndex === index ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;

