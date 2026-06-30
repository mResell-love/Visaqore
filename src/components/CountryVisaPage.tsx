import React, { useState } from 'react';
import { SharedHeader } from './SharedHeader';
import './CountryVisaPage.css';

interface CountryVisaPageProps {
  country: string;
  onBack: () => void;
  onCheckout: () => void;
}

const CountryVisaPage: React.FC<CountryVisaPageProps> = ({ country, onBack, onCheckout }) => {
  const [selectedTimeline, setSelectedTimeline] = useState<'standard' | 'express'>('standard');

  // Hardcode Sweden specific styling/image for now, but this is dynamic based on props
  const heroImage = country.toLowerCase() === 'sweden' 
    ? 'https://images.unsplash.com/photo-1509356843151-3e7d96241e11?auto=format&fit=crop&w=2000&q=80' // Beautiful Stockholm shot
    : 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=2000&q=80'; // Fallback travel image

  return (
    <div className="country-page">
      <SharedHeader onLogoClick={onBack} />

      {/* Hero Section */}
      <section className="hero-section" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>{country} Visa for Indians</h1>
          <div className="hero-badge">
            <span className="badge-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            </span> 
            Schengen in 15 days
          </div>
          <button className="check-docs-btn" onClick={onCheckout}>
            Check Required Documents
          </button>
        </div>
      </section>

      {/* Main Content Layout */}
      <main className="content-layout">
        
        {/* Left Column: Info & Timeline */}
        <div className="left-column">
          <h2 className="section-title">Visa Information</h2>
          
          <div className="info-grid">
            <div className="info-item">
              <div className="info-icon blue-bg">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
              </div>
              <div>
                <label>Type:</label>
                <p>Schengen</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon blue-bg">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              </div>
              <div>
                <label>Length of Stay:</label>
                <p>90 days</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon green-bg">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              </div>
              <div>
                <label>Validity:</label>
                <p>180 days</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon blue-bg">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
              </div>
              <div>
                <label>Entry:</label>
                <p>Multiple</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon blue-bg">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
              </div>
              <div>
                <label>Method:</label>
                <p>Embassy</p>
              </div>
            </div>
          </div>

          <h2 className="section-title timeline-title">
            <span className="dot-indicator"></span> Get a Guaranteed Visa on
          </h2>

          <div className="timeline-selector">
            <div 
              className={`timeline-option ${selectedTimeline === 'standard' ? 'selected' : ''}`}
              onClick={() => setSelectedTimeline('standard')}
            >
              <div className="timeline-header">
                <div className="radio-circle">
                  {selectedTimeline === 'standard' && <div className="radio-inner"></div>}
                </div>
                <div className="timeline-details">
                  <strong>30 Jun 2026 at 01:47 PM</strong>
                  <span className="view-timeline">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    View Timeline ⌄
                  </span>
                </div>
              </div>
              {selectedTimeline === 'standard' && <div className="selected-badge">✓ Selected</div>}
            </div>

            <div className="timeline-divider">
              <span className="faster-badge">4 days sooner</span>
            </div>

            <div 
              className={`timeline-option express-option ${selectedTimeline === 'express' ? 'selected' : ''}`}
              onClick={() => setSelectedTimeline('express')}
            >
              <div className="timeline-header">
                <div className="radio-circle">
                  {selectedTimeline === 'express' && <div className="radio-inner"></div>}
                </div>
                <div className="timeline-details">
                  <strong>26 Jun 2026 at 01:47 AM</strong>
                  <span className="view-timeline">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    View Timeline ⌄
                  </span>
                </div>
              </div>
              {selectedTimeline === 'express' && <div className="selected-badge">✓ Selected</div>}
            </div>
          </div>
        </div>

        {/* Right Column: Pricing Card */}
        <div className="right-column">
          <div className="pricing-card">
            <div className="pricing-header">
              <span className="guaranteed-tag">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                Guaranteed by 30th Jun, 01:47 pm
              </span>
              <span className="faster-tag">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                4 days faster
              </span>
            </div>
            
            <div className="pricing-amount">
              <h2>SEK 850</h2>
              <p>TO BE PAID NOW</p>
            </div>

            <button className="start-app-btn" onClick={onCheckout}>
              Start Application
            </button>

            <div className="fee-breakdown">
              <div className="fee-row">
                <div className="fee-label">
                  <strong>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                    Pay Now
                  </strong>
                  <span>Government Fees</span>
                </div>
                <div className="fee-value">SEK 850</div>
              </div>
              
              <div className="fee-row">
                <div className="fee-label">
                  <strong>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                    Pay on approval
                  </strong>
                  <span>Processing Fee</span>
                </div>
                <div className="fee-value">SEK 243</div>
              </div>

              <div className="fee-divider"></div>

              <div className="fee-row total-row">
                <strong>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                  Total Amount
                </strong>
                <strong>SEK 1,093</strong>
              </div>
            </div>

            <div className="queries-section">
              <span>Have Queries?</span>
              <button className="whatsapp-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
              </button>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default CountryVisaPage;
