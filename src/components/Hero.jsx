import React, { useState, useEffect } from "react";
import "../styles/Hero.css";
import resume from "../assets/Tamanna_Resume.pdf";

const Hero = () => {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const fullText = "Tamanna Aggarwal";
  
  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + fullText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 150); // typing speed
      
      return () => clearTimeout(timeout);
    }
  }, [currentIndex]);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="hero-section">
      
      {/* BACKGROUND DECORATION */}
      <div className="hero-bg">
        <div className="hero-blob hero-blob-1"></div>
        <div className="hero-blob hero-blob-2"></div>
      </div>

      <div className="hero-container">

        {/* LEFT CONTENT: Text & CTA */}
        <div className="hero-content">
          
          {/* Badge Text */}
          <div className="hero-badge">
            <span className="hero-badge-dot">
              <span className="hero-badge-ping"></span>
              <span className="hero-badge-solid"></span>
            </span>
            <p>Open for work</p>
          </div>

          {/* Main Heading with Typing Effect */}
          <div className="hero-headings">
            <h1 className="hero-title">
              <span className="typing-text">
                {displayedText}
              </span>
            </h1>
            
            <h2 className="hero-subtitle">
              MERN Stack Developer 
              <span className="hero-divider">—</span> 
              <span className="hero-subtitle-highlight">Java & DSA Enthusiast</span>
            </h2>
          </div>

          {/* Description Text */}
          <p className="hero-description">
            I architect <span className="hero-highlight">robust backends</span> and 
            <span className="hero-highlight"> seamless interfaces</span>. Focused on clean 
            code and the logic behind high-performance applications.
          </p>

          {/* ACTION BUTTONS */}
          <div className="hero-buttons">
            <button onClick={scrollToProjects} className="hero-btn hero-btn-primary">
              Explore My Projects
            </button>

            <a href={resume} download className="hero-btn hero-btn-secondary">
              Get Resume
              <svg className="hero-btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
          </div>

        </div>

        {/* RIGHT CONTENT: SVG Illustration */}
        <div className="hero-image-wrapper">
          <div className="hero-image-glow"></div>
          
          <div className="hero-image-container">
            <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" className="hero-svg-illustration">
              
              {/* Presentation Screen Behind */}
              <g className="presentation-screen">
                {/* Screen Frame */}
                <rect x="50" y="80" width="280" height="200" rx="8" fill="#1d1d1d" stroke="#334155" strokeWidth="3"/>
                
                {/* Screen Content - Charts/Graphs */}
                <g opacity="0.9">
                  {/* Chart bars */}
                  <rect x="80" y="180" width="30" height="60" rx="2" fill="#6366f1" opacity="0.7"/>
                  <rect x="120" y="150" width="30" height="90" rx="2" fill="#8b5cf6" opacity="0.7"/>
                  <rect x="160" y="160" width="30" height="80" rx="2" fill="#6366f1" opacity="0.7"/>
                  <rect x="200" y="140" width="30" height="100" rx="2" fill="#a78bfa" opacity="0.7"/>
                  <rect x="240" y="170" width="30" height="70" rx="2" fill="#8b5cf6" opacity="0.7"/>
                  
                  {/* Line graph */}
                  <polyline 
                    points="80,120 120,110 160,115 200,95 240,100 280,90" 
                    fill="none" 
                    stroke="#e3405f" 
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  
                  {/* Data points */}
                  <circle cx="80" cy="120" r="4" fill="#e3405f"/>
                  <circle cx="120" cy="110" r="4" fill="#e3405f"/>
                  <circle cx="160" cy="115" r="4" fill="#e3405f"/>
                  <circle cx="200" cy="95" r="4" fill="#e3405f"/>
                  <circle cx="240" cy="100" r="4" fill="#e3405f"/>
                  <circle cx="280" cy="90" r="4" fill="#e3405f"/>
                </g>
                
                {/* Screen Stand */}
                <rect x="155" y="280" width="40" height="8" rx="2" fill="#1d1d1d"/>
                <rect x="140" y="288" width="70" height="4" rx="2" fill="#334155"/>
              </g>

              {/* Desk/Table */}
              <ellipse cx="380" cy="520" rx="150" ry="25" fill="#1d1d1d" opacity="0.3"/>
              <rect x="250" y="480" width="260" height="50" rx="8" fill="#1d1d1d" opacity="0.5"/>

              {/* Laptop */}
              <g className="laptop">
                {/* Laptop Base */}
                <rect x="320" y="450" width="120" height="6" rx="2" fill="#1d1d1d"/>
                <rect x="325" y="456" width="110" height="2" rx="1" fill="#334155"/>
                
                {/* Laptop Screen */}
                <rect x="330" y="360" width="100" height="95" rx="3" fill="#1d1d1d"/>
                <rect x="335" y="365" width="90" height="85" rx="2" fill="#0f172a"/>
                
                {/* Code on Screen */}
                <rect x="342" y="375" width="35" height="2" rx="1" fill="#6366f1" opacity="0.8"/>
                <rect x="342" y="382" width="50" height="2" rx="1" fill="#8b5cf6" opacity="0.8"/>
                <rect x="342" y="389" width="42" height="2" rx="1" fill="#6366f1" opacity="0.8"/>
                <rect x="342" y="396" width="55" height="2" rx="1" fill="#a78bfa" opacity="0.8"/>
                <rect x="342" y="403" width="38" height="2" rx="1" fill="#8b5cf6" opacity="0.8"/>
                <rect x="342" y="410" width="48" height="2" rx="1" fill="#6366f1" opacity="0.8"/>
                <rect x="342" y="417" width="40" height="2" rx="1" fill="#a78bfa" opacity="0.8"/>
                <rect x="342" y="424" width="52" height="2" rx="1" fill="#8b5cf6" opacity="0.8"/>
              </g>

              {/* Woman Character */}
              <g className="woman-character">
                {/* Body */}
                <ellipse cx="380" cy="480" rx="40" ry="45" fill="#e3405f"/>
                
                {/* Coat/Blazer Details */}
                <path d="M 350 460 Q 350 455 355 453 L 365 453 L 365 490 L 355 490 Q 350 488 350 483 Z" fill="#c92a47"/>
                <path d="M 410 460 Q 410 455 405 453 L 395 453 L 395 490 L 405 490 Q 410 488 410 483 Z" fill="#c92a47"/>
                
                {/* Collar */}
                <path d="M 370 440 L 365 448 L 375 452 L 380 448 L 385 452 L 395 448 L 390 440 Z" fill="#1d1d1d"/>
                
                {/* Arms */}
                <ellipse cx="345" cy="470" rx="12" ry="35" fill="#e3405f" transform="rotate(-20 345 470)"/>
                <ellipse cx="415" cy="470" rx="12" ry="35" fill="#e3405f" transform="rotate(20 415 470)"/>
                
                {/* Hands on Laptop */}
                <ellipse cx="340" cy="445" rx="10" ry="7" fill="#ddd6fe"/>
                <ellipse cx="420" cy="445" rx="10" ry="7" fill="#ddd6fe"/>
                
                {/* Neck */}
                <rect x="372" y="428" width="16" height="16" rx="3" fill="#ddd6fe"/>
                
                {/* Head */}
                <ellipse cx="380" cy="415" rx="28" ry="32" fill="#ddd6fe"/>
                
                {/* Hair - Long */}
                <path d="M 352 405 Q 352 380 365 372 Q 380 368 395 372 Q 408 380 408 405 Q 408 420 405 428 L 405 435 Q 402 440 395 440 L 365 440 Q 358 440 355 435 L 355 428 Q 352 420 352 405 Z" fill="#1d1d1d"/>
                
                {/* Hair side strands */}
                <path d="M 354 410 Q 348 415 345 425 L 350 428 Q 352 420 355 415 Z" fill="#1d1d1d"/>
                <path d="M 406 410 Q 412 415 415 425 L 410 428 Q 408 420 405 415 Z" fill="#1d1d1d"/>
                
                {/* Face Features */}
                <ellipse cx="368" cy="412" rx="3" ry="3" fill="#1d1d1d"/>
                <ellipse cx="392" cy="412" rx="3" ry="3" fill="#1d1d1d"/>
                
                {/* Smile */}
                <path d="M 370 422 Q 380 426 390 422" stroke="#1d1d1d" strokeWidth="2" fill="none" strokeLinecap="round"/>
                
                {/* Blush */}
                <ellipse cx="360" cy="418" rx="6" ry="4" fill="#e3405f" opacity="0.3"/>
                <ellipse cx="400" cy="418" rx="6" ry="4" fill="#e3405f" opacity="0.3"/>
              </g>

              {/* Decorative Elements */}
              <g className="decorations" opacity="0.5">
                {/* Coffee Cup */}
                <g transform="translate(480, 460)">
                  <ellipse cx="0" cy="10" rx="18" ry="6" fill="#1d1d1d" opacity="0.3"/>
                  <rect x="-15" y="-5" width="30" height="20" rx="3" fill="none" stroke="#6366f1" strokeWidth="2"/>
                  <path d="M 15 5 Q 22 5 22 10 Q 22 15 15 15" fill="none" stroke="#6366f1" strokeWidth="2"/>
                  {/* Steam */}
                  <path d="M -8 -8 Q -10 -15 -8 -20" stroke="#8b5cf6" strokeWidth="1.5" fill="none" opacity="0.6" strokeLinecap="round"/>
                  <path d="M 0 -8 Q -2 -15 0 -20" stroke="#8b5cf6" strokeWidth="1.5" fill="none" opacity="0.6" strokeLinecap="round"/>
                  <path d="M 8 -8 Q 6 -15 8 -20" stroke="#8b5cf6" strokeWidth="1.5" fill="none" opacity="0.6" strokeLinecap="round"/>
                </g>
                
                {/* Floating Code Symbols */}
                <text x="500" y="200" fill="#6366f1" fontSize="28" fontFamily="monospace" opacity="0.4">{"{ }"}</text>
                <text x="520" y="300" fill="#8b5cf6" fontSize="24" fontFamily="monospace" opacity="0.4">{"</>"}</text>
                
                {/* Stars/Sparkles */}
                <circle cx="520" cy="150" r="3" fill="#a78bfa"/>
                <circle cx="540" cy="250" r="2" fill="#6366f1"/>
                <circle cx="500" cy="350" r="2.5" fill="#8b5cf6"/>
              </g>

              {/* Shadow */}
              <ellipse cx="380" cy="525" rx="80" ry="12" fill="#000" opacity="0.2"/>
            </svg>
          </div>
        </div>

      </div>

      {/* SCROLL INDICATOR */}
      <div className="hero-scroll-indicator">
        <div className="hero-scroll-box">
          <div className="hero-scroll-dot"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;