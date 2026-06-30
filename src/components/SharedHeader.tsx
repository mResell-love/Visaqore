import React, { useState, useRef, useEffect } from 'react';
import './SharedHeader.css';

const FLAG_CDN = 'https://flagcdn.com';
const ALL_NATIONALITIES = ['se', 'in', 'us', 'gb', 'de', 'fr', 'no', 'dk', 'fi', 'it', 'es', 'pt', 'ch', 'nl', 'ca', 'au', 'jp', 'cn', 'br', 'za', 'ae', 'sg'];

interface SharedHeaderProps {
  onLogoClick?: () => void;
  onLoginClick?: () => void;
}

export const SharedHeader: React.FC<SharedHeaderProps> = ({ onLogoClick, onLoginClick }) => {
  const [isScrolling, setIsScrolling] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [userCountryCode, setUserCountryCode] = useState('se');
  const [isNationalityOpen, setIsNationalityOpen] = useState(false);
  const [nationalitySearchQuery, setNationalitySearchQuery] = useState('');
  const nationalityRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (nationalityRef.current && !nationalityRef.current.contains(e.target as Node)) {
        setIsNationalityOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolling(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`shared-header ${isScrolling ? 'is-scrolling' : ''}`} onMouseEnter={() => setIsFocused(true)} onMouseLeave={() => setIsFocused(false)}>
      <nav className="header-nav">
        <div className="nav-left">
          <a href="#destinations" className="nav-link">Destinations</a>
          <a href="#how" className="nav-link">How it works</a>
          <a href="#visa-compass" className="nav-link">Visa Compass</a>
        </div>
        <a href="/" className="logo-container" onClick={(e) => {
          if (onLogoClick) {
            e.preventDefault();
            onLogoClick();
          }
        }}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="435 12 258 244" width="40" height="40">
            <defs>
              <linearGradient id="_6atuv70" gradientUnits="userSpaceOnUse" x1="503.598" y1="186.018" x2="510.267" y2="147.102"><stop offset="0" stopColor="#008eba"/><stop offset="1" stopColor="#01bedc"/></linearGradient>
              <linearGradient id="_6atuv71" gradientUnits="userSpaceOnUse" x1="579.485" y1="83.202" x2="602.062" y2="79.365"><stop offset="0" stopColor="#31b269"/><stop offset="1" stopColor="#3dd27e"/></linearGradient>
              <linearGradient id="_6atuv72" gradientUnits="userSpaceOnUse" x1="679.856" y1="46.604" x2="533.773" y2="179.993"><stop offset="0" stopColor="#008ebf"/><stop offset="1" stopColor="#01e9f1"/></linearGradient>
            </defs>
            <path d="M561.431 35.809C636.44-20.72 706.628 59.862 669.87 129.511 652.096 163.189 594.974 219.104 562.789 243.125 561.502 244.077 560.176 244.978 558.813 245.824 582.971 218.063 640.333 150.626 653.013 118.306 656.592 109.352 658.029 99.699 657.212 90.104 654.064 48.843 612.688 27.009 579.877 55.649 591.229 75.124 595.469 100.314 567.689 107.193 531.508 107.646 533.203 77.876 545.899 53.314 550.399 46.523 555.602 41.377 561.431 35.809z" fill="url(#_6atuv72)" />
            <path d="M567.689 107.193C565.646 101.975 564.531 96.447 564.39 90.853 564.166 76.417 570.028 65.748 579.877 55.649 591.229 75.124 595.469 100.314 567.689 107.193z" fill="url(#_6atuv71)" />
            <path d="M460.462 138.145C452.137 128.27 446.747 119.729 443.689 106.972 439.257 89.191 442.278 70.392 452.064 54.847 462.582 38.157 479.305 26.221 498.63 21.609 518.154 17.074 537.322 20.849 554.255 31.21L561.431 35.809C555.602 41.377 550.399 46.523 545.899 53.314L543.049 52.515C521.112 32.609 486.369 39.711 467.344 60.21 456.556 71.797 450.948 87.199 451.789 102.931 452.267 113.675 456.127 127.95 462.663 136.621L460.462 138.145z" fill="#00ABCF" />
            <path d="M543.049 52.515C545.553 46.61 550.149 35.589 554.255 31.21L561.431 35.809C555.602 41.377 550.399 46.523 545.899 53.314L543.049 52.515z" fill="#009790" />
            <path d="M483.403 142.857L484.009 143.509C485.292 146.171 483.755 151.464 483.144 154.611 487.518 158.765 491.852 162.282 496.505 166.092 501.678 159.025 507.022 152.084 512.535 145.274 510.459 154.756 506.565 165.22 503.346 174.51 506.642 178.215 515.341 188.211 509.287 192.354 506.157 192.201 504.5 191.149 501.722 189.74 499.956 187.295 497.083 183.903 495.132 181.464 484.882 182.571 476.302 184.629 465.498 185.271 471.496 180.764 482.536 176.035 489.725 172.678L479.723 157.884C476.128 157.962 472.495 158.572 469.997 156.547 470.617 151.56 478.925 149.861 483.403 142.857z" fill="url(#_6atuv70)" />
            <path d="M462.663 136.621C464.23 138.286 468.496 144.23 470.087 146.337 465.724 143.25 464.167 141.973 460.462 138.145L462.663 136.621z" fill="#61D0E5" />
          </svg>
          Visaqore
        </a>
        <div className="nav-right">
          <div className="nationality-container" style={{ position: 'relative' }} ref={nationalityRef}>
            <button className="control-btn nationality-btn" onClick={() => setIsNationalityOpen(!isNationalityOpen)}>
              <img src={`${FLAG_CDN}/${userCountryCode}.svg`} alt="Nationality" />
            </button>
            {isNationalityOpen && (
              <div className="nationality-dropdown">
                <div className="nationality-dropdown-header">
                  <input 
                    type="text" 
                    placeholder="Search country..." 
                    className="nationality-search-input"
                    value={nationalitySearchQuery}
                    onChange={e => setNationalitySearchQuery(e.target.value)}
                    autoFocus
                  />
                </div>
                <div className="nationality-options-list">
                  {(() => {
                    const filtered = ALL_NATIONALITIES.filter(code => {
                      const name = new Intl.DisplayNames(['en'], { type: 'region' }).of(code.toUpperCase()) || '';
                      return name.toLowerCase().includes(nationalitySearchQuery.toLowerCase());
                    });

                    if (filtered.length === 0) {
                      return <div className="nationality-no-results">No countries found</div>;
                    }

                    return filtered.map(code => (
                      <button key={code} className="nationality-option" onClick={() => { 
                        setUserCountryCode(code); 
                        setIsNationalityOpen(false); 
                        setNationalitySearchQuery('');
                      }}>
                        <img src={`${FLAG_CDN}/${code}.svg`} alt={code} />
                        {new Intl.DisplayNames(['en'], { type: 'region' }).of(code.toUpperCase())}
                      </button>
                    ));
                  })()}
                </div>
              </div>
            )}
          </div>
          <button className="control-btn profile-btn" onClick={onLoginClick}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
};
