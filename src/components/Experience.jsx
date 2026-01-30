import React, { useEffect, useRef, useState } from "react";
import "../styles/Experience.css";
import experienceImg from "../assets/experience.png";
import TypewriterText from "./TypewriterText";

const Experience = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState([]);
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const experiences = [
    {
      title: "Software Development Intern",
      organization: "Coder Veda(RASSP TECH (OPC) Pvt. Ltd.)",
      period: "July 2025 - Aug 2025",
      achievements: [
        "Worked on developing and enhancing web application features using React and modern JavaScript",
        "Collaborated with the backend team to integrate REST APIs and handle dynamic data rendering",
        "Improved UI responsiveness and user experience by optimizing components and fixing bugs",
      ],
    },
    {
      title: "HackMait 6.0 – Finalist",
      organization: "Maharaja Agrasen Institute of Technology (MAIT)",
      period: "2024",
      achievements: [
        "Selected among top 17 teams out of 700+ participants",
        "Cleared 3 competitive rounds including PPT presentation and product demo",
        "Collaborated in team 'Deadline Dominators' to build a real-world problem-solving web solution",
      ],
    },
    {
      title: "Mathethon – 3rd Prize Winner",
      organization: "GTBIT",
      period: "2024",
      achievements: [
        "Developed a tribute website highlighting contributions of renowned mathematicians",
        "Recognized for creativity, presentation, and technical execution",
        "Secured 3rd position in a competitive inter-college mathematics hackathon",
      ],
    },
  ];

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
        threshold: 0.1,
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

  useEffect(() => {
    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            setVisibleCards((prev) => {
              if (!prev.includes(index)) {
                return [...prev, index];
              }
              return prev;
            });
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px"
      }
    );

    cardsRef.current.forEach((card) => {
      if (card) cardObserver.observe(card);
    });

    return () => {
      cardsRef.current.forEach((card) => {
        if (card) cardObserver.unobserve(card);
      });
    };
  }, []);

  return (
    <section id="experience" className="experience-section" ref={sectionRef}>
      <div className="experience-container">
        <h2 className={`experience-heading ${isVisible ? 'visible' : ''}`}>
          Experience & Achievements
        </h2>

        {/* INTRO BLOCK */}
        <div className={`experience-intro ${isVisible ? 'visible' : ''}`}>
          <div className="experience-intro-text">
            <TypewriterText
              text="My experience spans teaching, hackathons, and real-world project building. I enjoy explaining complex concepts in a simple way, collaborating in fast-paced environments, and transforming ideas into practical solutions. These experiences have strengthened my problem-solving skills, teamwork, and ability to deliver under pressure."
              speed={19}
            />
          </div>

          <div className="experience-intro-image">
            <img src={experienceImg} alt="Experience illustration" />
          </div>
        </div>

        {/* EXPERIENCE CARDS */}
        <div className="experience-list">
          {experiences.map((exp, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              data-index={index}
              className={`experience-card ${
                visibleCards.includes(index) ? 'visible' : ''
              } ${index % 2 === 0 ? 'slide-right' : 'slide-left'}`}
            >
              <div className="experience-header">
                <div>
                  <h3 className="experience-title">{exp.title}</h3>
                  <p className="experience-org">{exp.organization}</p>
                </div>
                <span className="experience-period">{exp.period}</span>
              </div>

              <ul className="experience-points">
                {exp.achievements.map((point, idx) => (
                  <li key={idx}>
                    <span className="bullet">▹</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;