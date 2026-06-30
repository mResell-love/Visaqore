import React from 'react';
import './HowItWorks.css';

export const HowItWorks: React.FC = () => {
  return (
    <section className="how-section" id="how">
      <div className="how-container">
        <h2 className="how-title">How Visaqore Works</h2>
        
        <div className="how-steps">
          {/* Step 1 */}
          <div className="how-step">
            <div className="how-step-left">
              <div className="how-number-container">
                <span className="how-number">01</span>
                <div className="how-line gradient-1"></div>
              </div>
              <div className="how-text">
                <h3>Find Your Destination</h3>
                <p>Search for any country globally to instantly access up-to-date visa requirements, fees, and processing times.</p>
              </div>
            </div>
            <div className="how-step-right">
              <div className="how-graphic-card">
                <div className="mock-browser">
                  <div className="mock-dots">
                    <span className="mock-dot red"></span>
                    <span className="mock-dot yellow"></span>
                    <span className="mock-dot green"></span>
                  </div>
                  <div className="mock-search-bar">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <span className="mock-placeholder">Where to next?</span>
                  </div>
                  <div className="mock-globe-placeholder">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="2" y1="12" x2="22" y2="12"></line>
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                    </svg>
                  </div>
                  <div className="mock-grid">
                    <div className="mock-box"></div>
                    <div className="mock-box"></div>
                    <div className="mock-box"></div>
                    <div className="mock-box"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="how-step">
            <div className="how-step-left">
              <div className="how-number-container">
                <span className="how-number">02</span>
                <div className="how-line gradient-2"></div>
              </div>
              <div className="how-text">
                <h3>Match Your Profile</h3>
                <p>Our Visa Compass analyzes your nationality and travel history to recommend the exact documents you need.</p>
              </div>
            </div>
            <div className="how-step-right">
              <div className="how-graphic-card">
                <div className="mock-matcher-ui">
                  <div className="mock-profile-circle">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00ABCF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </div>
                  <div className="mock-scan-line"></div>
                  <div className="mock-checklist">
                    <div className="mock-check-item">
                      <div className="mock-check-icon"></div>
                      <div className="mock-form-line w-50"></div>
                    </div>
                    <div className="mock-check-item">
                      <div className="mock-check-icon"></div>
                      <div className="mock-form-line w-70"></div>
                    </div>
                    <div className="mock-check-item">
                      <div className="mock-check-icon pending"></div>
                      <div className="mock-form-line w-40"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="how-step">
            <div className="how-step-left">
              <div className="how-number-container">
                <span className="how-number">03</span>
                <div className="how-line gradient-3"></div>
              </div>
              <div className="how-text">
                <h3>Submit with Ease</h3>
                <p>Fill out our streamlined, jargon-free application form and securely upload your passport—all in under 5 minutes.</p>
              </div>
            </div>
            <div className="how-step-right">
              <div className="how-graphic-card">
                <div className="mock-form-ui">
                  <div className="mock-form-line w-70"></div>
                  <div className="mock-form-line w-40"></div>
                  <div className="mock-document">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <line x1="16" y1="13" x2="8" y2="13"></line>
                      <line x1="16" y1="17" x2="8" y2="17"></line>
                      <polyline points="10 9 9 9 8 9"></polyline>
                    </svg>
                  </div>
                  <div className="mock-action-buttons">
                    <div className="mock-btn outline"></div>
                    <div className="mock-btn solid"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="how-step">
            <div className="how-step-left">
              <div className="how-number-container">
                <span className="how-number">04</span>
                {/* No line for the last step */}
              </div>
              <div className="how-text">
                <h3>Travel Approved</h3>
                <p>We handle the embassy bureaucracy. Receive your approved e-Visa directly in your inbox, ready for your trip.</p>
              </div>
            </div>
            <div className="how-step-right">
              <div className="how-graphic-card">
                <div className="mock-success-ui">
                  <div className="mock-check-circle">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div className="mock-form-line w-50 center mt-4"></div>
                  <div className="mock-form-line w-30 center mt-2"></div>
                  <div className="mock-visa-stamp">APPROVED</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
