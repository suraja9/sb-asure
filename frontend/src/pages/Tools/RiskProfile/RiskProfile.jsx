import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import './RiskProfile.css';

function RiskProfile() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const questions = [
    {
      id: 'age',
      question: 'What is your age?',
      options: [
        { value: 'low', label: 'Below 30', score: 3 },
        { value: 'medium', label: '30-45', score: 2 },
        { value: 'high', label: '45-60', score: 1 },
        { value: 'very-high', label: 'Above 60', score: 0 }
      ]
    },
    {
      id: 'investment-goal',
      question: 'What is your primary investment goal?',
      options: [
        { value: 'low', label: 'Capital Preservation', score: 0 },
        { value: 'medium', label: 'Regular Income', score: 1 },
        { value: 'high', label: 'Wealth Creation', score: 2 },
        { value: 'very-high', label: 'Aggressive Growth', score: 3 }
      ]
    },
    {
      id: 'time-horizon',
      question: 'What is your investment time horizon?',
      options: [
        { value: 'low', label: 'Less than 1 year', score: 0 },
        { value: 'medium', label: '1-3 years', score: 1 },
        { value: 'high', label: '3-7 years', score: 2 },
        { value: 'very-high', label: 'More than 7 years', score: 3 }
      ]
    },
    {
      id: 'risk-tolerance',
      question: 'How would you react to a 20% drop in your portfolio?',
      options: [
        { value: 'low', label: 'Sell everything immediately', score: 0 },
        { value: 'medium', label: 'Sell some investments', score: 1 },
        { value: 'high', label: 'Hold and wait', score: 2 },
        { value: 'very-high', label: 'Buy more (it\'s a buying opportunity)', score: 3 }
      ]
    },
    {
      id: 'experience',
      question: 'What is your investment experience?',
      options: [
        { value: 'low', label: 'No experience', score: 0 },
        { value: 'medium', label: 'Limited experience', score: 1 },
        { value: 'high', label: 'Moderate experience', score: 2 },
        { value: 'very-high', label: 'Extensive experience', score: 3 }
      ]
    }
  ];

  const handleAnswer = (questionId, value, score) => {
    setAnswers({
      ...answers,
      [questionId]: { value, score }
    });
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      calculateResult();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const calculateResult = () => {
    const totalScore = Object.values(answers).reduce((sum, answer) => sum + answer.score, 0);
    const maxScore = questions.length * 3;
    const percentage = (totalScore / maxScore) * 100;

    let riskLevel, profile, recommendations;
    
    if (percentage <= 25) {
      riskLevel = 'Conservative';
      profile = {
        equity: 20,
        debt: 60,
        gold: 10,
        others: 10
      };
      recommendations = [
        'Fixed Deposits',
        'Debt Mutual Funds',
        'Government Bonds',
        'Liquid Funds'
      ];
    } else if (percentage <= 50) {
      riskLevel = 'Moderate';
      profile = {
        equity: 40,
        debt: 45,
        gold: 10,
        others: 5
      };
      recommendations = [
        'Balanced Mutual Funds',
        'Large Cap Equity Funds',
        'Debt Funds',
        'Hybrid Funds'
      ];
    } else if (percentage <= 75) {
      riskLevel = 'Moderately Aggressive';
      profile = {
        equity: 60,
        debt: 30,
        gold: 5,
        others: 5
      };
      recommendations = [
        'Equity Mutual Funds',
        'Mid Cap Funds',
        'Small Cap Funds',
        'ELSS'
      ];
    } else {
      riskLevel = 'Aggressive';
      profile = {
        equity: 80,
        debt: 10,
        gold: 5,
        others: 5
      };
      recommendations = [
        'Equity Mutual Funds',
        'Small Cap Funds',
        'Sectoral Funds',
        'Direct Stocks'
      ];
    }

    setResult({
      riskLevel,
      profile,
      recommendations,
      score: totalScore,
      percentage: Math.round(percentage)
    });
  };

  const currentQuestion = questions[currentStep];
  const isAnswered = answers[currentQuestion.id];

  return (
    <div className="risk-profile-page">
      <Navbar />
      
      {/* Hero Section */}
      <section className="risk-hero">
        <div className="risk-hero-backdrop">
          <div className="risk-hero-gradient"></div>
          <div className="risk-gauge-visual">
            <div className="gauge-container">
              <svg className="gauge-svg" viewBox="0 0 200 120">
                <path
                  d="M 20 100 A 80 80 0 0 1 180 100"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.2)"
                  strokeWidth="12"
                />
                <path
                  d="M 20 100 A 80 80 0 0 1 180 100"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.6)"
                  strokeWidth="12"
                  strokeDasharray="251.2"
                  strokeDashoffset="125.6"
                  className="gauge-fill"
                />
                <text x="100" y="80" textAnchor="middle" fill="white" fontSize="24" fontWeight="700">75%</text>
                <text x="100" y="100" textAnchor="middle" fill="rgba(255, 255, 255, 0.8)" fontSize="12">Risk Score</text>
              </svg>
            </div>
            <div className="risk-levels">
              <div className="risk-level">
                <div className="level-dot conservative"></div>
                <span>Conservative</span>
              </div>
              <div className="risk-level">
                <div className="level-dot moderate"></div>
                <span>Moderate</span>
              </div>
              <div className="risk-level">
                <div className="level-dot aggressive"></div>
                <span>Aggressive</span>
              </div>
            </div>
          </div>
        </div>
        <div className="risk-hero-container">
          <div className="breadcrumb">
            <Link to="/tools">Tools</Link>
            <span>/</span>
            <span>Investment Risk Profile</span>
          </div>
          <div className="hero-content-center">
            <div className="hero-badge">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span>5-Minute Assessment</span>
            </div>
            <h1 className="risk-hero-title">
              Discover Your
              <span className="gradient-text"> Risk Profile</span>
            </h1>
            <p className="risk-hero-subtitle">
              Take our quick assessment to understand your risk tolerance and get personalized investment recommendations
            </p>
            <div className="hero-stats-grid">
              <div className="stat-box">
                <div className="stat-icon">📊</div>
                <div className="stat-text">
                  <div className="stat-value">5</div>
                  <div className="stat-desc">Questions</div>
                </div>
              </div>
              <div className="stat-box">
                <div className="stat-icon">⚡</div>
                <div className="stat-text">
                  <div className="stat-value">2 Min</div>
                  <div className="stat-desc">Time</div>
                </div>
              </div>
              <div className="stat-box">
                <div className="stat-icon">🎯</div>
                <div className="stat-text">
                  <div className="stat-value">100%</div>
                  <div className="stat-desc">Personalized</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!result ? (
        <section className="assessment-section">
          <div className="assessment-container">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
            <div className="progress-text">
              Question {currentStep + 1} of {questions.length}
            </div>

            <div className="question-card">
              <h2 className="question-text">{currentQuestion.question}</h2>
              
              <div className="options-grid">
                {currentQuestion.options.map((option, index) => (
                  <button
                    key={index}
                    className={`option-btn ${isAnswered?.value === option.value ? 'selected' : ''}`}
                    onClick={() => handleAnswer(currentQuestion.id, option.value, option.score)}
                  >
                    <div className="option-content">
                      <div className="option-label">{option.label}</div>
                    </div>
                    {isAnswered?.value === option.value && (
                      <svg className="check-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>

              <div className="navigation-buttons">
                <button 
                  className="nav-btn prev-btn"
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                >
                  Previous
                </button>
                <button 
                  className="nav-btn next-btn"
                  onClick={handleNext}
                  disabled={!isAnswered}
                >
                  {currentStep === questions.length - 1 ? 'Get Results' : 'Next'}
                </button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="results-section">
          <div className="results-container">
            <div className="result-card">
              <div className="result-header">
                <h2 className="result-title">Your Risk Profile</h2>
                <div className={`risk-badge risk-${result.riskLevel.toLowerCase().replace(' ', '-')}`}>
                  {result.riskLevel}
                </div>
              </div>

              <div className="risk-score">
                <div className="score-circle">
                  <svg className="score-svg" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke="#e2e8f0"
                      strokeWidth="8"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke="#9C27B0"
                      strokeWidth="8"
                      strokeDasharray={`${2 * Math.PI * 50 * (result.percentage / 100)} ${2 * Math.PI * 50}`}
                      strokeDashoffset={2 * Math.PI * 50 * 0.25}
                      transform="rotate(-90 60 60)"
                    />
                  </svg>
                  <div className="score-text">
                    <span className="score-value">{result.percentage}%</span>
                    <span className="score-label">Risk Score</span>
                  </div>
                </div>
              </div>

              <div className="portfolio-allocation">
                <h3 className="allocation-title">Recommended Portfolio Allocation</h3>
                <div className="allocation-chart">
                  <div className="allocation-item">
                    <div className="allocation-bar">
                      <div 
                        className="allocation-fill equity"
                        style={{ width: `${result.profile.equity}%` }}
                      >
                        <span>{result.profile.equity}%</span>
                      </div>
                    </div>
                    <div className="allocation-label">Equity</div>
                  </div>
                  <div className="allocation-item">
                    <div className="allocation-bar">
                      <div 
                        className="allocation-fill debt"
                        style={{ width: `${result.profile.debt}%` }}
                      >
                        <span>{result.profile.debt}%</span>
                      </div>
                    </div>
                    <div className="allocation-label">Debt</div>
                  </div>
                  <div className="allocation-item">
                    <div className="allocation-bar">
                      <div 
                        className="allocation-fill gold"
                        style={{ width: `${result.profile.gold}%` }}
                      >
                        <span>{result.profile.gold}%</span>
                      </div>
                    </div>
                    <div className="allocation-label">Gold</div>
                  </div>
                  <div className="allocation-item">
                    <div className="allocation-bar">
                      <div 
                        className="allocation-fill others"
                        style={{ width: `${result.profile.others}%` }}
                      >
                        <span>{result.profile.others}%</span>
                      </div>
                    </div>
                    <div className="allocation-label">Others</div>
                  </div>
                </div>
              </div>

              <div className="recommendations">
                <h3 className="recommendations-title">Recommended Investment Options</h3>
                <div className="recommendations-grid">
                  {result.recommendations.map((rec, index) => (
                    <div key={index} className="recommendation-card">
                      <div className="rec-icon">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div className="rec-name">{rec}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="result-cta">
                <button className="cta-btn">Get Personalized Portfolio</button>
                <button className="cta-btn-secondary" onClick={() => {
                  setResult(null);
                  setCurrentStep(0);
                  setAnswers({});
                }}>
                  Retake Assessment
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}

export default RiskProfile;

