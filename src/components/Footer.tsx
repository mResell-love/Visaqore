import React from 'react';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="435 12 258 244" width="32" height="32">
                <defs>
                  <linearGradient id="_ft_6atuv72" gradientUnits="userSpaceOnUse" x1="679.856" y1="46.604" x2="533.773" y2="179.993">
                    <stop offset="0" stopColor="#008ebf"/>
                    <stop offset="1" stopColor="#01e9f1"/>
                  </linearGradient>
                </defs>
                <path d="M561.431 35.809C636.44-20.72 706.628 59.862 669.87 129.511 652.096 163.189 594.974 219.104 562.789 243.125 561.502 244.077 560.176 244.978 558.813 245.824 582.971 218.063 640.333 150.626 653.013 118.306 656.592 109.352 658.029 99.699 657.212 90.104 654.064 48.843 612.688 27.009 579.877 55.649 591.229 75.124 595.469 100.314 567.689 107.193 531.508 107.646 533.203 77.876 545.899 53.314 550.399 46.523 555.602 41.377 561.431 35.809z" fill="url(#_ft_6atuv72)"/>
                <path d="M460.462 138.145C452.137 128.27 446.747 119.729 443.689 106.972 439.257 89.191 442.278 70.392 452.064 54.847 462.582 38.157 479.305 26.221 498.63 21.609 518.154 17.074 537.322 20.849 554.255 31.21L561.431 35.809C555.602 41.377 550.399 46.523 545.899 53.314L543.049 52.515C521.112 32.609 486.369 39.711 467.344 60.21 456.556 71.797 450.948 87.199 451.789 102.931 452.267 113.675 456.127 127.95 462.663 136.621L460.462 138.145z" fill="#00ABCF"/>
              </svg>
              <span>Visaqore</span>
            </div>
            <p className="footer-tagline">Simplifying global travel with smart, fast, and secure e-Visa processing.</p>
            
            <div className="footer-trustpilot">
              <div className="tp-top-row">
                <div className="tp-brand-logo">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#00b67a" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  <span className="tp-brand-text">Trustpilot</span>
                </div>
                <div className="tp-squares">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="tp-square full">
                      <svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                      </svg>
                    </div>
                  ))}
                  <div className="tp-square half">
                    <svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="tp-bottom-text">
                4.6 OUT OF 5 BASED ON 147 REVIEWS
              </div>
            </div>

            <div className="footer-apps">
              <a href="#" className="app-btn apple">
                <svg viewBox="0 0 384 512" width="26" height="26" fill="currentColor"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
                <div className="app-text">
                  <span className="app-sub">Download on the</span>
                  <span className="app-title">App Store</span>
                </div>
              </a>
              <a href="#" className="app-btn google">
                <svg viewBox="0 0 512 512" width="24" height="24">
                  <path fill="#4CAF50" d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1z"/>
                  <path fill="#03A9F4" d="M47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0z"/>
                  <path fill="#F44336" d="M425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8z"/>
                  <path fill="#FFEB3B" d="M104.6 499l280.8-161.2-60.1-60.1L104.6 499z"/>
                </svg>
                <div className="app-text">
                  <span className="app-sub">GET IT ON</span>
                  <span className="app-title">Google Play</span>
                </div>
              </a>
            </div>
          </div>

          <div className="footer-links-grid">
            <div className="footer-column">
              <h4>Product</h4>
              <a href="#">Features</a>
              <a href="#">Destinations</a>
              <a href="#">Visa Compass</a>
              <a href="#">Pricing</a>
            </div>
            <div className="footer-column">
              <h4>Company</h4>
              <a href="#">About Us</a>
              <a href="#">Careers</a>
              <a href="#">Blog</a>
              <a href="#">Contact</a>
            </div>
            <div className="footer-column">
              <h4>Legal</h4>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Refund Policy</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            © {new Date().getFullYear()} Visaqore Inc. All rights reserved.
          </div>
          <div className="footer-payments">
            {/* Visa */}
            <svg width="28" height="18" viewBox="0 0 36 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="24" rx="4" fill="#F1F5F9"/><path d="M14.5 16.5L16.2 6H18.9L17.2 16.5H14.5ZM24.6 6.3C24 6.1 23.1 5.9 22.1 5.9C19.5 5.9 17.6 7.3 17.6 9.4C17.6 11 19 11.9 20 12.4C21 12.9 21.4 13.2 21.4 13.6C21.4 14.3 20.6 14.6 19.8 14.6C18.6 14.6 17.9 14.3 17.4 14L17 13.8L16.6 16.2C17.2 16.5 18.3 16.7 19.5 16.7C22.4 16.7 24.2 15.3 24.2 13.2C24.2 11.1 21.4 10.9 21.4 9.8C21.4 9.4 21.8 8.9 22.8 8.8C23.2 8.7 24.2 8.7 25 9.1L24.6 6.3ZM29.2 6H27C26.3 6 25.8 6.4 25.5 7.1L21.8 16.5H24.6L25.2 14.9H28.6L28.9 16.5H31.3L29.2 6ZM26 12.7L27.3 9L28.1 12.7H26ZM13.8 6H11.5C10.9 6 10.5 6.3 10.2 6.9L6.5 16.5H9.3L9.9 14.9H13.6L13.8 16.5H16.4L13.8 6Z" fill="#1434CB"/></svg>
            {/* Mastercard */}
            <svg width="28" height="18" viewBox="0 0 36 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="24" rx="4" fill="#F1F5F9"/><circle cx="13" cy="12" r="6" fill="#EB001B"/><circle cx="23" cy="12" r="6" fill="#F79E1B"/><path fillRule="evenodd" clipRule="evenodd" d="M18 16.899A5.998 5.998 0 0021 12a5.998 5.998 0 00-3-4.899A5.998 5.998 0 0015 12a5.998 5.998 0 003 4.899z" fill="#FF5F00"/></svg>
            {/* Apple Pay */}
            <svg width="28" height="18" viewBox="0 0 36 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="24" rx="4" fill="#F1F5F9"/><path d="M14.6 15.6C14.6 13.9 16 13 17.6 12.9C17.6 12.8 17.5 12.7 17.4 12.5C17 11.9 16.2 11.6 15.2 11.6C14.3 11.6 13.4 12.2 12.9 12.2C12.4 12.2 11.7 11.7 10.9 11.7C9.9 11.7 9 12.2 8.5 13.1C7.5 14.8 8.2 17.4 9.2 18.8C9.7 19.5 10.3 20.3 11.1 20.2C11.8 20.2 12.1 19.7 13 19.7C13.9 19.7 14.1 20.2 14.9 20.2C15.8 20.2 16.3 19.5 16.8 18.8C17.4 17.9 17.6 17 17.6 16.9C17.6 16.9 14.6 15.8 14.6 15.6ZM13.8 10.7C14.2 10.2 14.5 9.5 14.4 8.7C13.8 8.8 13 9.1 12.5 9.7C12.2 10.1 11.9 10.8 12 11.5C12.7 11.6 13.4 11.2 13.8 10.7Z" fill="#000"/><path d="M22.9 8.8H21.5V17H22.9C24.3 17 25.1 16.2 25.1 14.8C25.1 13.5 24.3 12.6 22.9 12.6H22V9.9H22.9C23.9 9.9 24.5 10.4 24.6 11.3H25.8C25.7 9.8 24.6 8.8 22.9 8.8ZM22.8 16H22V13.6H22.8C23.5 13.6 23.9 14 23.9 14.8C23.9 15.5 23.5 16 22.8 16ZM28.8 14.4H26.7C26.8 15.4 27.4 16 28.3 16C28.9 16 29.4 15.7 29.6 15.1H30.8C30.4 16.3 29.5 17 28.2 17C26.6 17 25.4 15.8 25.4 14.3C25.4 12.8 26.6 11.6 28.2 11.6C29.7 11.6 30.8 12.8 30.8 14.3V14.4ZM26.7 13.5H29.6C29.5 12.6 28.9 12.5 28.2 12.5C27.4 12.5 26.8 12.8 26.7 13.5ZM34.7 11.7L33.3 15.5L31.8 11.7H30.4L32.6 17.5L31.4 21H32.7L36 11.7H34.7Z" fill="#000"/></svg>
            {/* GPay */}
            <svg width="28" height="18" viewBox="0 0 36 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="24" rx="4" fill="#F1F5F9"/><path d="M15.4 11.9H10.1C10.2 12.5 10.6 13 11.3 13C11.8 13 12.2 12.7 12.4 12.3H13.6C13.3 13.2 12.4 14 11.3 14C9.8 14 8.7 12.9 8.7 11.4C8.7 9.9 9.8 8.8 11.3 8.8C12.7 8.8 13.8 9.9 13.8 11.4V11.5H10.1C10.2 10.3 11 9.8 11.3 9.8C11.9 9.8 12.4 10.2 12.5 10.8H15.4V11.9ZM16.3 14H15.1V8.9H16.3V14ZM21.9 11.4C21.9 12.9 20.8 14 19.3 14C17.8 14 16.7 12.9 16.7 11.4C16.7 9.9 17.8 8.8 19.3 8.8C20.8 8.8 21.9 9.9 21.9 11.4ZM20.6 11.4C20.6 10.4 19.9 9.8 19.3 9.8C18.6 9.8 18 10.4 18 11.4C18 12.4 18.6 13 19.3 13C19.9 13 20.6 12.4 20.6 11.4ZM26.4 8.9L24.4 14.8H23.1L24.1 11.9L22.1 8.9H23.5L24.6 10.9L25.1 11.9H25.1L25.6 10.9L26.7 8.9H28.1L25.4 16.8H24.1L26.4 8.9H26.4Z" fill="#5F6368"/><path d="M12.7 6.1C12.4 6.1 12 6.2 11.8 6.4V5H13.3V6.2C13.1 6.1 12.9 6.1 12.7 6.1Z" fill="#4285F4"/><path d="M10.2 5.3V7.2H11.8C11.9 6.8 12.2 6.4 12.7 6.1C12.4 5.6 11.9 5.3 11.3 5.3C10.9 5.3 10.5 5.4 10.2 5.5V5.3Z" fill="#34A853"/><path d="M10.2 5.5C10.5 5.4 10.9 5.3 11.3 5.3C10.7 5.3 10.2 5.6 9.8 6.1V6.1C10.2 6.1 10.5 6.1 10.7 5.9C10.4 5.8 10.2 5.7 10.2 5.5Z" fill="#FBBC04"/><path d="M9.8 6.1C10.2 5.6 10.7 5.3 11.3 5.3C11.9 5.3 12.4 5.6 12.7 6.1C12.2 6.4 11.9 6.8 11.8 7.2H10.2V6.1H9.8Z" fill="#EA4335"/></svg>
          </div>
          <div className="footer-socials">
            {/* Facebook */}
            <a href="#" className="social-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            {/* Twitter */}
            <a href="#" className="social-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
            </a>
            {/* Instagram */}
            <a href="#" className="social-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
          </div>
        </div>
        
      </div>
    </footer>
  );
};
