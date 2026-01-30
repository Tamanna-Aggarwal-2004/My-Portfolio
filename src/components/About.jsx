import React, { useEffect, useRef, useState } from "react";
import "../styles/About.css";

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px"
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="about-container">

        <h2 className={`about-heading ${isVisible ? 'visible' : ''}`}>
          About Me
        </h2>

        <div className="about-content">
          
          {/* LEFT ILLUSTRATION */}
          <div className={`about-image ${isVisible ? 'visible' : ''}`}>
            <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
              {/* Background decorative circle */}
              <circle cx="250" cy="250" r="200" fill="#6366f1" opacity="0.1"/>
              
              {/* Sitting surface/bean bag */}
              <ellipse cx="250" cy="380" rx="120" ry="40" fill="#8b5cf6" opacity="0.3"/>
              <path d="M 150 360 Q 150 340 170 335 L 330 335 Q 350 340 350 360 L 340 385 Q 340 395 330 400 L 170 400 Q 160 395 160 385 Z" fill="#EF4444" opacity="0.5"/>
              
              {/* Laptop base */}
              <rect x="180" y="320" width="140" height="8" rx="2" fill="#1e293b"/>
              <rect x="185" y="328" width="130" height="3" rx="1" fill="#334155"/>
              
              {/* Laptop screen */}
              <rect x="190" y="240" width="120" height="85" rx="3" fill="#0f172a"/>
              <rect x="195" y="245" width="110" height="75" rx="2" fill="#1e293b"/>
              
              {/* Screen content - code lines */}
              <rect x="202" y="252" width="40" height="3" rx="1" fill="#6366f1" opacity="0.7"/>
              <rect x="202" y="260" width="55" height="3" rx="1" fill="#8b5cf6" opacity="0.7"/>
              <rect x="202" y="268" width="48" height="3" rx="1" fill="#6366f1" opacity="0.7"/>
              <rect x="202" y="276" width="60" height="3" rx="1" fill="#a78bfa" opacity="0.7"/>
              <rect x="202" y="284" width="35" height="3" rx="1" fill="#8b5cf6" opacity="0.7"/>
              <rect x="202" y="292" width="52" height="3" rx="1" fill="#6366f1" opacity="0.7"/>
              <rect x="202" y="300" width="45" height="3" rx="1" fill="#a78bfa" opacity="0.7"/>
              
              {/* Woman's body - sitting position */}
              <path d="M 250 360 L 230 340 L 230 280 Q 230 270 240 270 L 260 270 Q 270 270 270 280 L 270 340 Z" fill="#EF4444"/>
              
              {/* Arms */}
              <path d="M 235 285 Q 220 290 210 305 L 215 310 Q 225 298 238 293 Z" fill="#EF4444"/>
              <path d="M 265 285 Q 280 290 290 305 L 285 310 Q 275 298 262 293 Z" fill="#EF4444"/>
              
              {/* Hands on laptop */}
              <ellipse cx="215" cy="315" rx="8" ry="6" fill="#c4b5fd"/>
              <ellipse cx="285" cy="315" rx="8" ry="6" fill="#c4b5fd"/>
              
              {/* Neck */}
              <rect x="242" y="258" width="16" height="14" rx="2" fill="#ddd6fe"/>
              
              {/* Head */}
              <ellipse cx="250" cy="245" rx="24" ry="28" fill="#ddd6fe"/>
              
              {/* Hair */}
              <path d="M 226 235 Q 226 215 235 210 Q 245 205 250 205 Q 255 205 265 210 Q 274 215 274 235 Q 274 245 270 250 L 230 250 Q 226 245 226 235 Z" fill="#EF4444"/>
              
              {/* Hair detail - side strands */}
              <path d="M 228 240 Q 222 242 220 250 L 225 252 Q 227 245 230 243 Z" fill="#EF4444"/>
              <path d="M 272 240 Q 278 242 280 250 L 275 252 Q 273 245 270 243 Z" fill="#EF4444"/>
              
              {/* Face features - simple */}
              <circle cx="240" cy="242" r="2" fill="#1e293b"/>
              <circle cx="260" cy="242" r="2" fill="#1e293b"/>
              <path d="M 245 252 Q 250 254 255 252" stroke="#EF4444" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
              
              {/* Decorative elements - floating icons */}
              <g opacity="0.4">
                {/* Code brackets */}
                <text x="350" y="200" fill="#6366f1" fontSize="24" fontFamily="monospace">{"{ }"}</text>
                
                {/* Coffee cup */}
                <circle cx="380" cy="300" r="15" fill="none" stroke="#8b5cf6" strokeWidth="2"/>
                <rect x="372" y="295" width="16" height="12" fill="none" stroke="#8b5cf6" strokeWidth="2"/>
                <path d="M 388 300 Q 395 300 395 305 Q 395 310 388 310" fill="none" stroke="#8b5cf6" strokeWidth="2"/>
                
                {/* Stars */}
                <circle cx="140" cy="180" r="3" fill="#a78bfa"/>
                <circle cx="370" cy="250" r="3" fill="#a78bfa"/>
                <circle cx="120" cy="280" r="2" fill="#6366f1"/>
              </g>
              
              {/* Shadow under woman */}
              <ellipse cx="250" cy="385" rx="60" ry="8" fill="#000" opacity="0.15"/>
            </svg>
          </div>

          {/* RIGHT TEXT */}
          <div className={`about-card ${isVisible ? 'visible' : ''}`}>
            <p className="about-text">
              I’m a Computer Science student specializing in full-stack web development, with hands-on experience in building scalable and user-centric applications using the MERN stack and Java. I enjoy transforming ideas into functional, efficient products by writing clean, maintainable, and well-structured code.

My core strengths include problem-solving, backend logic design, and creating seamless user experiences backed by robust APIs and secure authentication systems. I have a strong foundation in Data Structures and Algorithms, which helps me approach complex problems methodically and develop optimized solutions.

Currently.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;