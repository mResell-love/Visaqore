import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import Globe from 'react-globe.gl';
import { SharedHeader } from './SharedHeader';
import { HowItWorks } from './HowItWorks';
import { Features } from './Features';
import { Footer } from './Footer';
import './Home.css';

interface HomeProps {
  onCheckout: (planId: 'basic' | 'premium') => void;
  onApply: (country: string) => void;
  onLogin?: () => void;
}

const FLAG_CDN = 'https://hatscripts.github.io/circle-flags/flags';

const destinations = [
  { country: "Albania", code: "al", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 41, lng: 20 },
  { country: "Angola", code: "ao", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -12.5, lng: 18.5 },
  { country: "Anguilla", code: "ai", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 18.25, lng: -63.16666666 },
  { country: "Antigua and Barbuda", code: "ag", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 17.05, lng: -61.8 },
  { country: "Argentina", code: "ar", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -34, lng: -64 },
  { country: "Aruba", code: "aw", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 12.5, lng: -69.96666666 },
  { country: "Australia", code: "au", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -27, lng: 133 },
  { country: "Austria", code: "at", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 47.33333333, lng: 13.33333333 },
  { country: "Azerbaijan", code: "az", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 40.5, lng: 47.5 },
  { country: "Bahamas", code: "bs", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 24.25, lng: -76 },
  { country: "Bahrain", code: "bh", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 26, lng: 50.55 },
  { country: "Bangladesh", code: "bd", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 24, lng: 90 },
  { country: "Barbados", code: "bb", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 13.16666666, lng: -59.53333333 },
  { country: "Belarus", code: "by", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 53, lng: 28 },
  { country: "Belgium", code: "be", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 50.83333333, lng: 4 },
  { country: "Benin", code: "bj", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 9.5, lng: 2.25 },
  { country: "Bhutan", code: "bt", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 27.5, lng: 90.5 },
  { country: "Brazil", code: "br", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -10, lng: -55 },
  { country: "Bulgaria", code: "bg", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 43, lng: 25 },
  { country: "Burkina Faso", code: "bf", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 13, lng: -2 },
  { country: "Burundi", code: "bi", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -3.5, lng: 30 },
  { country: "Cambodia", code: "kh", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 13, lng: 105 },
  { country: "Cameroon", code: "cm", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 6, lng: 12 },
  { country: "Canada", code: "ca", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 60, lng: -95 },
  { country: "China", code: "cn", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 35, lng: 105 },
  { country: "Colombia", code: "co", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 4, lng: -72 },
  { country: "DR Congo", code: "cd", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 0, lng: 25 },
  { country: "Ivory Coast", code: "ci", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 8, lng: -5 },
  { country: "Croatia", code: "hr", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 45.16666666, lng: 15.5 },
  { country: "Czechia", code: "cz", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 49.75, lng: 15.5 },
  { country: "Denmark", code: "dk", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 56, lng: 10 },
  { country: "Djibouti", code: "dj", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 11.5, lng: 43 },
  { country: "Dominica", code: "dm", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 15.41666666, lng: -61.33333333 },
  { country: "Dominican Republic", code: "do", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 19, lng: -70.66666666 },
  { country: "United Arab Emirates", code: "ae", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 24, lng: 54 },
  { country: "El Salvador", code: "sv", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 13.83333333, lng: -88.91666666 },
  { country: "Estonia", code: "ee", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 59, lng: 26 },
  { country: "Ethiopia", code: "et", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 8, lng: 38 },
  { country: "Fiji", code: "fj", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -18, lng: 175 },
  { country: "Finland", code: "fi", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 64, lng: 26 },
  { country: "France", code: "fr", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 46, lng: 2 },
  { country: "Gabon", code: "ga", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -1, lng: 11.75 },
  { country: "Georgia", code: "ge", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 42, lng: 43.5 },
  { country: "Germany", code: "de", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 51, lng: 9 },
  { country: "Greece", code: "gr", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 39, lng: 22 },
  { country: "Guinea", code: "gn", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 11, lng: -10 },
  { country: "Hong Kong", code: "hk", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 22.267, lng: 114.188 },
  { country: "Hungary", code: "hu", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 47, lng: 20 },
  { country: "Iceland", code: "is", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 65, lng: -18 },
  { country: "India", code: "in", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 20, lng: 77 },
  { country: "Indonesia", code: "id", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -5, lng: 120 },
  { country: "Iraq", code: "iq", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 33, lng: 44 },
  { country: "Israel", code: "il", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 31.47, lng: 35.13 },
  { country: "Italy", code: "it", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 42.83333333, lng: 12.83333333 },
  { country: "Japan", code: "jp", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 36, lng: 138 },
  { country: "Jordan", code: "jo", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 31, lng: 36 },
  { country: "Kenya", code: "ke", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 1, lng: 38 },
  { country: "Kuwait", code: "kw", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 29.5, lng: 45.75 },
  { country: "Laos", code: "la", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 18, lng: 105 },
  { country: "Latvia", code: "lv", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 57, lng: 25 },
  { country: "Liberia", code: "lr", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 6.5, lng: -9.5 },
  { country: "Liechtenstein", code: "li", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 47.26666666, lng: 9.53333333 },
  { country: "Lithuania", code: "lt", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 56, lng: 24 },
  { country: "Luxembourg", code: "lu", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 49.75, lng: 6.16666666 },
  { country: "Macau", code: "mo", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 22.16666666, lng: 113.55 },
  { country: "Madagascar", code: "mg", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -20, lng: 47 },
  { country: "Malawi", code: "mw", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -13.5, lng: 34 },
  { country: "Malaysia", code: "my", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 2.5, lng: 112.5 },
  { country: "Maldives", code: "mv", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 3.25, lng: 73 },
  { country: "Malta", code: "mt", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 35.83333333, lng: 14.58333333 },
  { country: "Mongolia", code: "mn", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 46, lng: 105 },
  { country: "Mozambique", code: "mz", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -18.25, lng: 35 },
  { country: "Myanmar", code: "mm", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 22, lng: 98 },
  { country: "Namibia", code: "na", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -22, lng: 17 },
  { country: "Nepal", code: "np", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 28, lng: 84 },
  { country: "Caribbean Netherlands", code: "bq", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 12.18, lng: -68.25 },
  { country: "New Zealand", code: "nz", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -41, lng: 174 },
  { country: "Norway", code: "no", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 62, lng: 10 },
  { country: "Pakistan", code: "pk", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 30, lng: 70 },
  { country: "Papua New Guinea", code: "pg", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -6, lng: 147 },
  { country: "Philippines", code: "ph", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 13, lng: 122 },
  { country: "Poland", code: "pl", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 52, lng: 20 },
  { country: "Portugal", code: "pt", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 39.5, lng: -8 },
  { country: "Qatar", code: "qa", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 25.5, lng: 51.25 },
  { country: "Romania", code: "ro", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 46, lng: 25 },
  { country: "Rwanda", code: "rw", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -2, lng: 30 },
  { country: "Saint Kitts and Nevis", code: "kn", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 17.33333333, lng: -62.75 },
  { country: "Sao Tome and Principe", code: "st", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 0.25, lng: 6.66666666 },
  { country: "Saudi Arabia", code: "sa", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 25, lng: 45 },
  { country: "Seychelles", code: "sc", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -4.58333333, lng: 55.66666666 },
  { country: "Sierra Leone", code: "sl", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 8.5, lng: -11.5 },
  { country: "Singapore", code: "sg", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 1.36666666, lng: 103.8 },
  { country: "Slovakia", code: "sk", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 48.66666666, lng: 19.5 },
  { country: "Slovenia", code: "si", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 46.11666666, lng: 14.81666666 },
  { country: "South Korea", code: "kr", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 37, lng: 127.5 },
  { country: "South Sudan", code: "ss", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 7, lng: 30 },
  { country: "Spain", code: "es", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 40, lng: -4 },
  { country: "Sri Lanka", code: "lk", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 7, lng: 81 },
  { country: "Sweden", code: "se", type: "Schengen", valid: "90 Days", fees: "SEK 990", lat: 62, lng: 15 },
  { country: "Taiwan", code: "tw", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 23.5, lng: 121 },
  { country: "Tanzania", code: "tz", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -6, lng: 35 },
  { country: "Thailand", code: "th", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 15, lng: 100 },
  { country: "Timor-Leste", code: "tl", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -8.83333333, lng: 125.91666666 },
  { country: "Togo", code: "tg", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 8, lng: 1.16666666 },
  { country: "Tunisia", code: "tn", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 34, lng: 9 },
  { country: "Turks and Caicos Islands", code: "tc", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 21.75, lng: -71.58333333 },
  { country: "Uganda", code: "ug", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 1, lng: 32 },
  { country: "United Kingdom", code: "gb", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 54, lng: -2 },
  { country: "Uzbekistan", code: "uz", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 41, lng: 64 },
  { country: "Venezuela", code: "ve", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 8, lng: -66 },
  { country: "Vietnam", code: "vn", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: 16.16666666, lng: 107.83333333 },
  { country: "Zambia", code: "zm", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -15, lng: 30 },
  { country: "Zimbabwe", code: "zw", type: "e-Visa", valid: "90 Days", fees: "SEK 450", lat: -20, lng: 30 },

].map(d => ({
  ...d,
  docs: ['Valid Passport', 'Recent Photo', 'Travel Itinerary', 'Proof of Funds']
}));

/* ─── Earth Globe (react-globe.gl) ─── */
function EarthGlobe({ items, onSelect, selectedCountry, hoveredCountry, globeEl, pauseRotation, uiRefs }: any) {
  const [countries, setCountries] = useState<any>({ features: [] });
  const [oceanBase64, setOceanBase64] = useState('');
  const [isGlobeLoaded, setIsGlobeLoaded] = useState(false);
  const [isHoveringGlobe, setIsHoveringGlobe] = useState(false);
  const spaceBgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Enable zoom and configure rotation on the 3D orbit controls
    if (isGlobeLoaded && globeEl.current && globeEl.current.controls) {
      try {
        const controls = globeEl.current.controls();
        if (controls) {
          controls.enableZoom = true;
          controls.enableDamping = true; // Adds momentum/inertia to dragging and zooming
          controls.dampingFactor = 0.05; // Makes the glide buttery smooth
          controls.zoomSpeed = 0.6; // Slows down the mouse wheel step to feel less jerky
          controls.maxDistance = 620; // Lock zoom out to default altitude
          controls.minDistance = 350; // Max zoom in
          controls.autoRotate = !selectedCountry && !pauseRotation && !isHoveringGlobe;
          controls.autoRotateSpeed = 0.5; // Slower rotation
        }
      } catch (e) {
        console.error('Globe controls error:', e);
      }
    }
  }, [oceanBase64, selectedCountry, isGlobeLoaded, pauseRotation, isHoveringGlobe]);

  useEffect(() => {
    if (globeEl.current && isGlobeLoaded) {
      if (selectedCountry) {
        const match = items.find((d: any) => d.country === selectedCountry);
        if (match) {
          // Point camera at the selected country, matching the altitude
          globeEl.current.pointOfView({ lat: match.lat, lng: match.lng, altitude: 5.2 }, 2000);
        }
      } else {
        // Default view
        globeEl.current.pointOfView({ lat: 60, lng: 10, altitude: 5.2 }, 2000);
      }
    }
  }, [selectedCountry, items, isGlobeLoaded]);

  useEffect(() => {
    let animFrame: number;
    const tick = () => {
      // Dynamically calculate radius based on live camera zoom
      let cameraDist = 620; // Default for altitude 5.2 with globe radius 100
      if (globeEl.current && globeEl.current.camera) {
        const camera = globeEl.current.camera();
        if (camera && camera.position) {
          cameraDist = camera.position.length();
        }
      }
      
      // Dynamically fade out space background when scrolling
      if (spaceBgRef.current) {
        if (isGlobeLoaded) {
          const zoomProgress = Math.max(0, Math.min(1, (cameraDist - 350) / 270));
          
          // Fade out based on page scroll. Starts fading at 400px and fades completely by 800px.
          const scrollOpacity = Math.max(0, 1 - ((window.scrollY - 400) / 400));
          
          spaceBgRef.current.style.opacity = scrollOpacity.toString();
          
          // Shift UI elements away from the globe as it expands
          if (uiRefs) {
            const shiftFactor = 1 - zoomProgress;
            if (uiRefs.nearbyListRef && uiRefs.nearbyListRef.current) {
              uiRefs.nearbyListRef.current.style.transform = `translateX(${shiftFactor * 140}px)`;
            }
          }
        } else {
          spaceBgRef.current.style.opacity = '0';
        }
      }
      animFrame = requestAnimationFrame(tick);
    };
    animFrame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrame);
  }, [isGlobeLoaded]);

  useEffect(() => {
    // Load GeoJSON data for flat vector countries
    fetch('https://raw.githubusercontent.com/vasturiano/react-globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson')
      .then(res => res.json())
      .then(setCountries);

    // Create a 1x1 solid blue pixel for the ocean texture
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#3b82f6'; // Light blue ocean matching the image
      ctx.fillRect(0,0,1,1);
      setOceanBase64(canvas.toDataURL());
    }
  }, []);

  const renderHtmlElement = useCallback((d: any) => {
    const el = document.createElement('div');
    el.className = 'earth-marker';
    el.dataset.country = d.country;
    el.style.pointerEvents = 'auto'; // Crucial for clicking over the 3D canvas
    el.innerHTML = `<img src="${FLAG_CDN}/${d.code}.svg" class="earth-marker-img" />`;
    
    el.onclick = (e) => {
      e.stopPropagation();
      onSelect(d.country);
    };
    return el;
  }, [onSelect]);

  // Lightweight marker state updater (runs only on selection change, not 60fps)
  useEffect(() => {
    const markers = document.querySelectorAll('.earth-marker');
    const hasSelection = !!selectedCountry || !!hoveredCountry;
    
    markers.forEach((marker: any) => {
      const country = marker.dataset.country;
      const isSelected = (selectedCountry && country === selectedCountry) || (hoveredCountry && country === hoveredCountry);
      
      if (hasSelection) {
        if (isSelected) {
          marker.classList.add('is-selected');
          marker.classList.remove('is-dimmed');
        } else {
          marker.classList.add('is-dimmed');
          marker.classList.remove('is-selected');
        }
      } else {
        marker.classList.remove('is-selected');
        marker.classList.remove('is-dimmed');
      }
    });
  }, [selectedCountry, hoveredCountry]);

  useEffect(() => {
    // Guaranteed fallback: Show globe after a short delay
    const timer = setTimeout(() => setIsGlobeLoaded(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (globeEl.current && globeEl.current.controls && globeEl.current.camera) {
      const controls = globeEl.current.controls();
      const camera = globeEl.current.camera();
      if (!controls || !camera) return;

      const rect = e.currentTarget.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dist = Math.sqrt(Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2));

      // Calculate approximate physical radius of the globe on screen based on camera distance
      const cameraDist = camera.position.length();
      const screenRadius = (620 / cameraDist) * 280; // 280px is base radius at max zoom-out

      const isOverGlobe = dist < screenRadius;
      controls.enableZoom = isOverGlobe;
      if (isHoveringGlobe !== isOverGlobe) {
        setIsHoveringGlobe(isOverGlobe);
      }
    }
  };

  return (
    <div className="globe-container" onMouseMove={handleMouseMove} onMouseLeave={() => { if (globeEl.current && globeEl.current.controls) { globeEl.current.controls().enableZoom = false; } setIsHoveringGlobe(false); }} style={{ position: 'relative', width: '100%', height: '700px', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'grab', transition: 'transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)' }}>
      <div ref={spaceBgRef} className="globe-space-background" style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '6000px',
        height: '6000px',
        background: 'radial-gradient(circle at center, #020617 0%, rgba(15, 23, 42, 1) 70%, rgba(15, 23, 42, 0) 100%)',
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0,
        transition: 'opacity 0.2s ease',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(1px 1px at 20px 30px, #fff, rgba(0,0,0,0)),
            radial-gradient(1px 1px at 40px 70px, #fff, rgba(0,0,0,0)),
            radial-gradient(1.5px 1.5px at 90px 40px, #fff, rgba(0,0,0,0)),
            radial-gradient(2px 2px at 160px 120px, #ddd, rgba(0,0,0,0)),
            radial-gradient(1px 1px at 130px 80px, #fff, rgba(0,0,0,0)),
            radial-gradient(1px 1px at 180px 10px, #fff, rgba(0,0,0,0))
          `,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
          opacity: 0.6
        }} />
        <div className="sun"></div>
      </div>
      {!isGlobeLoaded && (
        <div className="globe-loading-overlay">
          <div className="globe-spinner"></div>
        </div>
      )}
      {oceanBase64 && (
        <div className="globe-canvas-wrapper" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '1400px', height: '1400px', display: 'flex', justifyContent: 'center', alignItems: 'center', opacity: isGlobeLoaded ? 1 : 0, transition: 'opacity 1s ease', pointerEvents: isGlobeLoaded ? 'auto' : 'none' }}>
           <Globe
            ref={globeEl}
            width={1400}
            height={1400}
            backgroundColor="rgba(0,0,0,0)"
            globeImageUrl={oceanBase64}
            showAtmosphere={true}
            atmosphereColor="#ffffff"
            atmosphereAltitude={0.15}
            polygonsData={countries.features}
            polygonAltitude={0.015}
            polygonCapColor={(d: any) => {
              const isMatch = d.properties.ADMIN === selectedCountry || d.properties.ADMIN === hoveredCountry;
              return isMatch ? '#fde047' : '#a3e635';
            }}
            polygonSideColor={() => 'rgba(0,0,0,0)'}
            polygonStrokeColor={(d: any) => {
              const isMatch = d.properties.ADMIN === selectedCountry || d.properties.ADMIN === hoveredCountry;
              return isMatch ? '#facc15' : '#a3e635';
            }}
            htmlElementsData={items}
            htmlElement={renderHtmlElement}
            htmlLat="lat"
            htmlLng="lng"
          />
        </div>
      )}
    </div>
  );
}

/* ─── Haversine Distance Helper ─── */
function getDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

/* ─── Main Home Component ─── */
const Home: React.FC<HomeProps> = ({ onCheckout, onApply, onLogin }) => {
  const globeEl = useRef<any>();
  const [query, setQuery] = useState('');
  const [hoveredCountry, setHoveredCountry] = useState<string>('');
  const [nearbyDestinations, setNearbyDestinations] = useState<typeof destinations>([]);
  const [weatherData, setWeatherData] = useState<any>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const nearbyListRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState('');

  // Filter States
  const [activeFilter, setActiveFilter] = useState<'delivery' | 'type' | 'docs' | null>(null);
  const [deliveryFilter, setDeliveryFilter] = useState('Any Time');
  const [typeFilter, setTypeFilter] = useState('All Visa Types');
  const [docsFilter, setDocsFilter] = useState('Any Documents');

  const deliveryOptions = [
    { label: 'Any Time', count: 59 },
    { label: 'Instant', count: 3 },
    { label: 'Within 24 Hours', count: 4 },
    { label: '3-5 Days', count: 5 },
    { label: '6-7 Days', count: 16 },
    { label: '8-30 Days', count: 31 }
  ];
  const typeOptions = [
    { label: 'All Visa Types', count: 59 },
    { label: 'e-Visa', count: 56 },
    { label: 'Sticker Visa', count: 3 }
  ];
  
  const docsOptions = [
    { label: 'Any Documents', count: 59 },
    { label: 'Only Passport', count: 16 },
    { label: 'Passport & Bank Statements', count: 6 },
    { label: 'Passport, Bank Statements & Income Tax Return', count: 4 },
    { label: 'With US/UK/Schengen visa', count: 4 }
  ];

  // Close filter dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setActiveFilter(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Poll globe POV to find nearby destinations
  useEffect(() => {
    let interval: any;
    if (!selectedCountry) {
      interval = setInterval(() => {
        if (globeEl.current) {
          const pov = globeEl.current.pointOfView();
          if (pov) {
            const sorted = [...destinations].sort((a, b) => {
              const distA = getDistance(pov.lat, pov.lng, a.lat, a.lng);
              const distB = getDistance(pov.lat, pov.lng, b.lat, b.lng);
              return distA - distB;
            });
            const closest = sorted.slice(0, 4);
            setNearbyDestinations(prev => {
              const isSame = prev.length === closest.length && prev.every((p, i) => p.country === closest[i].country);
              return isSame ? prev : closest;
            });
          }
        }
      }, 200);
    }
    return () => clearInterval(interval);
  }, [selectedCountry]);

  const filtered = destinations.filter(d => {
    // 1. Search Query Filter
    if (query && !d.country.toLowerCase().includes(query.toLowerCase())) return false;
    
    // 2. Type Filter
    if (typeFilter !== 'All Visa Types') {
      if (typeFilter === 'e-Visa' && d.type !== 'e-Visa') return false;
      // The data has 'Schengen' which represents Sticker Visas in this dataset
      if (typeFilter === 'Sticker Visa' && d.type !== 'Schengen') return false; 
    }
    
    // 3. Delivery Filter (Deterministic mock based on country name)
    if (deliveryFilter !== 'Any Time') {
      const hash = d.country.length + d.country.charCodeAt(0);
      if (deliveryFilter === 'Instant' && hash % 6 !== 0) return false;
      if (deliveryFilter === 'Within 24 Hours' && hash % 6 !== 1) return false;
      if (deliveryFilter === '3-5 Days' && hash % 6 !== 2) return false;
      if (deliveryFilter === '6-7 Days' && hash % 6 !== 3) return false;
      if (deliveryFilter === '8-30 Days' && hash % 6 > 3) return false;
    }

    // 4. Docs Filter (Deterministic mock based on country name)
    if (docsFilter !== 'Any Documents') {
      const hash = d.country.length + d.country.charCodeAt(d.country.length - 1);
      if (docsFilter === 'Only Passport' && hash % 5 !== 0) return false;
      if (docsFilter === 'Passport & Bank Statements' && hash % 5 !== 1) return false;
      if (docsFilter === 'Passport, Bank Statements & Income Tax Return' && hash % 5 !== 2) return false;
      if (docsFilter === 'With US/UK/Schengen visa' && hash % 5 > 2) return false;
    }

    return true;
  });
  const popular = destinations.slice(0, 4);

  const selectedData = destinations.find(d => d.country === selectedCountry);
  const [lastSelectedData, setLastSelectedData] = useState<any>(destinations[0]);

  useEffect(() => {
    if (selectedData) {
      setLastSelectedData(selectedData);
    }
  }, [selectedData]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Update highlighted country as user types (debounced)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.length > 0) {
        const match = destinations.find(d =>
          d.country.toLowerCase().startsWith(query.toLowerCase())
        );
        if (match) {
          setSelectedCountry(match.country);
        } else {
          setSelectedCountry('');
        }
      } else {
        setSelectedCountry('');
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [query]);

  // removed local onApply

  useEffect(() => {
    if (selectedCountry) {
      const match = destinations.find(d => d.country === selectedCountry);
      if (match && match.lat && match.lng) {
        setWeatherData(null);
        const fetchWeather = async () => {
          try {
            let queryLat = match.lat;
            let queryLng = match.lng;
            let displayCity = match.country;

            // Fetch exact capital city and its coordinates dynamically using Open-Meteo Geocoding
            try {
              const tzRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(match.country)}&count=1`);
              if (tzRes.ok) {
                const tzData = await tzRes.json();
                if (tzData.results && tzData.results[0] && tzData.results[0].timezone) {
                  const tz = tzData.results[0].timezone;
                  const cityExtract = tz.split('/').pop()?.replace(/_/g, ' ');
                  
                  if (cityExtract) {
                    displayCity = cityExtract;
                    // Fetch exact coordinates for this city
                    const cityRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityExtract)}&count=1`);
                    if (cityRes.ok) {
                      const cityData = await cityRes.json();
                      if (cityData.results && cityData.results[0]) {
                        queryLat = cityData.results[0].latitude;
                        queryLng = cityData.results[0].longitude;
                      }
                    }
                  }
                }
              }
            } catch (err) {
              console.error("Failed to fetch capital city", err);
            }

            const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${queryLat}&longitude=${queryLng}&current_weather=true&timezone=auto`);
            if (response.ok) {
              const data = await response.json();
              const temp = data.current_weather.temperature;
              const code = data.current_weather.weathercode;
              let condition = "Clear";
              if (code > 0 && code <= 3) condition = "Clouds";
              else if (code <= 48) condition = "Fog";
              else if (code <= 55) condition = "Drizzle";
              else if (code <= 67) condition = "Rain";
              else if (code <= 77) condition = "Snow";
              else if (code <= 99) condition = "Storm";

              let mockLocalTime;
              try {
                mockLocalTime = new Date().toLocaleTimeString('en-US', { timeZone: data.timezone, hour: '2-digit', minute: '2-digit' });
              } catch (e) {
                mockLocalTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
              }

              setWeatherData({
                locationName: displayCity,
                mockLocalTime,
                current: { temp, weather: [{ main: condition }] }
              });
            } else {
              setWeatherData({ locationName: displayCity, mockLocalTime: '12:00 PM', current: { temp: 22, weather: [{ main: "Clear" }] }});
            }
          } catch (e) {
            console.error(e);
            setWeatherData({ locationName: match.country, mockLocalTime: '12:00 PM', current: { temp: 22, weather: [{ main: "Clear" }] }});
          }
        };
        fetchWeather();
      }
    } else {
      setWeatherData(null);
    }
  }, [selectedCountry]);

  const handleSelect = (country: string) => {
    setQuery(country);
    setSelectedCountry(country);
    setIsFocused(false);
  };

  const handleSphereSelect = useCallback((country: string) => {
    setQuery(country);
    setSelectedCountry(country);
  }, []);

  return (
    <div className="home-container">
      <SharedHeader onLoginClick={onLogin} />

      {/* Hero */}
      <section className="hero-section">
        <div ref={heroRef} style={{ transition: 'none' }}>
        <p className="hero-section-sub" style={{ marginBottom: '24px', fontSize: '1.1rem', color: '#d1d5db', fontWeight: 500 }}>
          Search your destination. We handle the rest.
        </p>

        {/* Search and Filters Container */}
        <div className="search-and-filter-container">
          {/* Search */}
          <div className="search-wrapper" ref={searchRef}>
          <div className={`search-box ${isFocused ? 'focused' : ''}`}>
            <svg className="search-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              type="text"
              placeholder="Search for a country..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  if (query.length > 0 && filtered.length > 0) {
                    setQuery(filtered[0].country);
                    setSelectedCountry(filtered[0].country);
                  }
                  setIsFocused(false);
                  e.currentTarget.blur();
                }
              }}
              className="search-input"
            />
            {query && (
              <button className="clear-btn" onClick={() => { setQuery(''); setSelectedCountry(''); }}>✕</button>
            )}
          </div>

          {isFocused && (
            <div className="dropdown">
              {query.length === 0 && (
                <>
                  <div className="dropdown-heading">Popular destinations</div>
                  {popular.map((d, i) => (
                    <button key={i} className="dropdown-item" onClick={() => handleSelect(d.country)}>
                      <img src={`${FLAG_CDN}/${d.code}.svg`} alt={d.country} className="dropdown-flag" />
                      <div className="dropdown-info">
                        <span className="dropdown-country">{d.country}</span>
                        <span className="dropdown-meta">{d.type} · {d.valid} · {d.fees}</span>
                      </div>
                      <svg className="dropdown-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"/>
                      </svg>
                    </button>
                  ))}
                </>
              )}
              {query.length > 0 && filtered.length > 0 && (
                <>
                  <div className="dropdown-heading">{filtered.length} result{filtered.length !== 1 ? 's' : ''}</div>
                  {filtered.map((d, i) => (
                    <button key={i} className="dropdown-item" onClick={() => handleSelect(d.country)}>
                      <img src={`${FLAG_CDN}/${d.code}.svg`} alt={d.country} className="dropdown-flag" />
                      <div className="dropdown-info">
                        <span className="dropdown-country">{d.country}</span>
                        <span className="dropdown-meta">{d.type} · {d.valid} · {d.fees}</span>
                      </div>
                      <svg className="dropdown-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"/>
                      </svg>
                    </button>
                  ))}
                </>
              )}
              {query.length > 0 && filtered.length === 0 && (
                <div className="dropdown-empty">
                  <span>No countries found for "{query}"</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Quick Filters */}
        <div className="quick-filters" ref={filterRef}>
          {/* Delivery Filter */}
          <div className="filter-item-wrapper">
            <div className={`filter-item ${activeFilter === 'delivery' ? 'active' : ''}`} onClick={() => setActiveFilter(activeFilter === 'delivery' ? null : 'delivery')}>
              <div className="filter-icon green-bg">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                </svg>
              </div>
              <div className="filter-text">
                <span className="filter-label">Visa delivery:</span>
                <span className="filter-value"><span className="truncate">{deliveryFilter}</span> <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
              </div>
            </div>
            {activeFilter === 'delivery' && (
              <div className="filter-dropdown">
                {deliveryOptions.map(opt => (
                  <button key={opt.label} className="filter-dropdown-item" onClick={() => { setDeliveryFilter(opt.label); setActiveFilter(null); }}>
                    <span className={`dropdown-dot ${deliveryFilter === opt.label ? 'active' : ''}`}></span>
                    <span className="opt-label">{opt.label}</span>
                    <span className="opt-count">• {opt.count}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <div className="filter-divider"></div>

          {/* Type Filter */}
          <div className="filter-item-wrapper">
            <div className={`filter-item ${activeFilter === 'type' ? 'active' : ''}`} onClick={() => setActiveFilter(activeFilter === 'type' ? null : 'type')}>
              <div className="filter-icon blue-bg">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17.8 19.2 16 11l-3.5 3.5C11 16 9.5 16.5 8 16c-1.5-.5-2.5-1.5-3-3s0-3 1.5-4.5L10 5 1.8 3.2C1.3 3 .8 3.5 1 4l3 10c.5 1.5 1.5 2.5 3 3 1.5.5 3 0 4.5-1.5L15 12l8.2 1.8c.5.2 1-.3.8-.8z"></path>
                  <path d="M22 22 2 2"></path>
                </svg>
              </div>
              <div className="filter-text">
                <span className="filter-label">Type:</span>
                <span className="filter-value"><span className="truncate">{typeFilter}</span> <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
              </div>
            </div>
            {activeFilter === 'type' && (
              <div className="filter-dropdown">
                {typeOptions.map(opt => (
                  <button key={opt.label} className="filter-dropdown-item" onClick={() => { setTypeFilter(opt.label); setActiveFilter(null); }}>
                    <span className={`dropdown-dot ${typeFilter === opt.label ? 'active' : ''}`}></span>
                    <span className="opt-label">{opt.label}</span>
                    <span className="opt-count">• {opt.count}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="filter-divider"></div>

          {/* Docs Filter */}
          <div className="filter-item-wrapper">
            <div className={`filter-item ${activeFilter === 'docs' ? 'active' : ''}`} onClick={() => setActiveFilter(activeFilter === 'docs' ? null : 'docs')}>
              <div className="filter-icon orange-bg">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                  <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
                  <path d="M9 14h6"></path>
                  <path d="M9 18h6"></path>
                  <path d="M9 10h.01"></path>
                </svg>
              </div>
              <div className="filter-text">
                <span className="filter-label">Documents:</span>
                <span className="filter-value"><span className="truncate">{docsFilter}</span> <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
              </div>
            </div>
            {activeFilter === 'docs' && (
              <div className="filter-dropdown">
                {docsOptions.map(opt => (
                  <button key={opt.label} className="filter-dropdown-item" onClick={() => { setDocsFilter(opt.label); setActiveFilter(null); }}>
                    <span className={`dropdown-dot ${docsFilter === opt.label ? 'active' : ''}`}></span>
                    <span className="opt-label">{opt.label}</span>
                    <span className="opt-count">• {opt.count}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        </div> {/* End of search-and-filter-container */}
        </div>
      </section>

      {/* Earth Layout */}
      <div className={`sphere-card-layout ${selectedCountry ? 'has-card' : ''}`}>
        <EarthGlobe
          globeEl={globeEl}
          items={destinations}
          onSelect={handleSphereSelect}
          selectedCountry={selectedCountry}
          hoveredCountry={hoveredCountry}
          pauseRotation={!!hoveredCountry}
          uiRefs={{ heroRef, nearbyListRef }}
        />
        
        {lastSelectedData && (
          <CountryCard
            data={lastSelectedData}
            weather={weatherData}
            onApply={() => onApply(lastSelectedData.country)}
            onClose={() => setSelectedCountry('')}
          />
        )}

        <div className={`nearby-list ${selectedCountry ? 'hidden' : ''}`}>
          <div ref={nearbyListRef} style={{ transition: 'none' }}>
            <h4 className="nearby-list-heading">Nearby Destinations</h4>
            <div className="nearby-list-content">
              {nearbyDestinations.map(d => (
              <button 
                key={d.country} 
                className="nearby-preview-card" 
                onClick={() => handleSphereSelect(d.country)}
                onMouseEnter={() => setHoveredCountry(d.country)}
                onMouseLeave={() => setHoveredCountry('')}
              >
                <img src={`https://flagcdn.com/w320/${d.code}.png`} alt={`${d.country} flag`} className="nearby-flag" />
                <div className="nearby-info">
                  <span className="nearby-country">{d.country}</span>
                  <span className="nearby-subtext">Click to explore</span>
                </div>
                <svg className="nearby-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            ))}
            </div>
          </div>
        </div>
      </div>

      <HowItWorks />
      <Footer />
    </div>
  );
};

/* ─── Country photos (Unsplash) ─── */
const COUNTRY_PHOTOS: Record<string, string> = {
  at: 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=1200&h=800&fit=crop',
  be: 'https://images.unsplash.com/photo-1559113202-c916b8e44373?w=1200&h=800&fit=crop',
  bg: 'https://images.unsplash.com/photo-1582202685710-5347209ff6ab?w=1200&h=800&fit=crop',
  hr: 'https://images.unsplash.com/photo-1555990538-1e15a12e18ca?w=1200&h=800&fit=crop',
  cz: 'https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=1200&h=800&fit=crop',
  dk: 'https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=1200&h=800&fit=crop',
  ee: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=1200&h=800&fit=crop',
  fi: 'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?w=1200&h=800&fit=crop',
  fr: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&h=800&fit=crop',
  de: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=1200&h=800&fit=crop',
  gr: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200&h=800&fit=crop',
  hu: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=1200&h=800&fit=crop',
  is: 'https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=1200&h=800&fit=crop',
  it: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=1200&h=800&fit=crop',
  lv: 'https://images.unsplash.com/photo-1591377003776-a1a4cfca8d53?w=1200&h=800&fit=crop',
  li: 'https://images.unsplash.com/photo-1573108037329-37aa135a142e?w=1200&h=800&fit=crop',
  lt: 'https://images.unsplash.com/photo-1571150703710-f54e5c639de4?w=1200&h=800&fit=crop',
  lu: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=1200&h=800&fit=crop',
  mt: 'https://images.unsplash.com/photo-1557439863-e9a67ceb1b1a?w=1200&h=800&fit=crop',
  nl: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=1200&h=800&fit=crop',
  no: 'https://images.unsplash.com/photo-1520769669658-f07657f5a307?w=1200&h=800&fit=crop',
  pl: 'https://images.unsplash.com/photo-1519197924294-4ba991a11128?w=1200&h=800&fit=crop',
  pt: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=1200&h=800&fit=crop',
  ro: 'https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=1200&h=800&fit=crop',
  sk: 'https://images.unsplash.com/photo-1581432036358-8a0a29e27e04?w=1200&h=800&fit=crop',
  si: 'https://images.unsplash.com/photo-1569091791842-7cfb64e04797?w=1200&h=800&fit=crop',
  es: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=1200&h=800&fit=crop',
  se: 'https://images.unsplash.com/photo-1509356843151-3e7d96241e11?w=1200&h=800&fit=crop',
  ch: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=1200&h=800&fit=crop',
  ca: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=1200&h=800&fit=crop', // Canada
  us: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200&h=800&fit=crop', // USA
  gb: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200&h=800&fit=crop', // UK
  au: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=1200&h=800&fit=crop', // Australia
  jp: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&h=800&fit=crop', // Japan
  br: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=1200&h=800&fit=crop', // Brazil
  cn: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=1200&h=800&fit=crop', // China
  in: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&h=800&fit=crop', // India
};

/* ─── Flag Dominant Colors ─── */
const FLAG_COLORS: Record<string, string> = {
  se: '#005293', // Sweden Blue
  fr: '#002395', // France Blue
  de: '#000000', // Germany Black
  it: '#008C45', // Italy Green
  es: '#AA151B', // Spain Red
  jp: '#BC002D', // Japan Red
  us: '#B31942', // US Red
  gb: '#012169', // UK Blue
  br: '#009739', // Brazil Green
  za: '#007749', // South Africa Green
  ca: '#FF0000', // Canada Red
  cn: '#EE1C25', // China Red
  in: '#FF9933', // India Orange
  ae: '#00732F', // UAE Green
  sg: '#ED2939', // Singapore Red
  au: '#00008B', // Australia Blue
  at: '#ED2939', // Austria
  be: '#000000', // Belgium
  dk: '#C60C30', // Denmark
  fi: '#002F6C', // Finland
  gr: '#0D5EAF', // Greece
  nl: '#AE1C28', // Netherlands
  no: '#BA0C2F', // Norway
  pl: '#DC143C', // Poland
  pt: '#006600', // Portugal
  ch: '#FF0000', // Switzerland
};

/* ─── Country Card ─── */
function CountryCard({
  data,
  weather,
  onApply,
  onClose,
}: {
  data: typeof destinations[0];
  weather?: any;
  onApply: () => void;
  onClose: () => void;
}) {
  const photo = COUNTRY_PHOTOS[data.code] || 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&h=800&fit=crop';
  const accentColor = FLAG_COLORS[data.code] || '#111';

  return (
    <div className="country-card wide-card">
      <div className="card-hero" style={{ backgroundImage: `url(${photo})` }}>
        <div className="card-overlay">
          <div className="card-top">
            <h2 className="country-name">{data.country.toUpperCase()}</h2>
            <div className="top-actions">
              <button className="apply-btn" onClick={onApply} style={{ backgroundColor: accentColor }}>
                Apply for Visa
              </button>
              <button className="close-btn" onClick={onClose} aria-label="Close">✕</button>
            </div>
          </div>

          <div className="card-bottom">
            <div className="country-stats">
              <div className="stat-item">
                <span className="stat-label">TYPE</span>
                <span className="stat-val">{data.type}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">VALID</span>
                <span className="stat-val">{data.valid}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">FEES</span>
                <span className="stat-val">{data.fees}</span>
              </div>
            </div>

            <div className="country-local-info-horizontal">
              <div className="local-info-item">
                <span className="local-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"></path>
                  </svg>
                </span>
                <div className="local-text">
                  <span className="local-label">Weather in {weather?.locationName || data.country}</span>
                  <span className="local-val">
                    {weather ? `${Math.round(weather.current.temp)}°C, ${weather.current.weather[0].main}` : 'Loading...'}
                  </span>
                </div>
              </div>
              <div className="local-info-item">
                <span className="local-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </span>
                <div className="local-text">
                  <span className="local-label">Local Time</span>
                  <span className="local-val">
                    {weather ? (weather.mockLocalTime || new Date().toLocaleTimeString('en-US', { timeZone: weather.timezone, hour: '2-digit', minute: '2-digit' })) : 'Loading...'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card-requirements">
        <h4 className="requirements-title">Documents Needed</h4>
        <ul className="requirements-list">
          {data.docs ? data.docs.map((doc: string, i: number) => (
            <li key={i}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              {doc}
            </li>
          )) : (
            <li>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              Standard requirements apply
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default Home;
