import React from 'react';
import './Features.css';

export const Features: React.FC = () => {
  return (
    <section className="features-section">
      <div className="features-container">
        <div className="features-header">
          <h2>Why travelers choose Visaqore</h2>
          <p>We've completely reimagined the visa application process to be faster, safer, and entirely stress-free.</p>
        </div>

        <div className="bento-grid">
          {/* Card 1: Speed */}
          <div className="bento-card card-large">
            <div className="bento-content">
              <div className="bento-icon blue">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
                </svg>
              </div>
              <h3>Lightning fast processing</h3>
              <p>Our smart automation cuts down application times by 70%. Get your documents approved and delivered in record time.</p>
            </div>
            <div className="bento-visual visual-speed">
              <div className="speed-bar-container">
                <div className="speed-label">
                  <span>Traditional</span>
                  <span>14 days</span>
                </div>
                <div className="speed-bar traditional"></div>
                
                <div className="speed-label mt-3">
                  <span className="visaqore-text">Visaqore</span>
                  <span className="visaqore-text">48 hours</span>
                </div>
                <div className="speed-bar visaqore">
                  <div className="speed-glow"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Security */}
          <div className="bento-card card-small">
            <div className="bento-content">
              <div className="bento-icon green">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
              <h3>Bank-level security</h3>
              <p>Your passports and personal data are encrypted and securely wiped after your trip.</p>
            </div>
          </div>

          {/* Card 3: Expert Review */}
          <div className="bento-card card-small">
            <div className="bento-content">
              <div className="bento-icon orange">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <h3>Zero rejections</h3>
              <p>Every application is reviewed by our visa experts before submission to the embassy.</p>
            </div>
          </div>

          {/* Card 4: Global Coverage */}
          <div className="bento-card card-medium">
            <div className="bento-content">
              <div className="bento-icon cyan">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
              </div>
              <h3>150+ Destinations</h3>
              <p>Whether you're going to Australia or Zimbabwe, we have the exact requirements mapped out.</p>
            </div>
            <div className="bento-visual visual-globe">
              <div className="mini-globe">
                <div className="globe-ring r1"></div>
                <div className="globe-ring r2"></div>
                <div className="globe-ring r3"></div>
                <div className="globe-dot d1"></div>
                <div className="globe-dot d2"></div>
                <div className="globe-dot d3"></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
