import React, { useEffect, useRef, useState } from "react";
import "../styles/Skills.css";
import javascript from "../assets/javascript.png"
import java from "../assets/java.png"
import python from "../assets/python.png"
import cpp from "../assets/cpp.png"
import mysql from "../assets/mysql.png"
import react from "../assets/react.png"
// import html from "../assets/html.png"
// import css from "../assets/css.png"
import nodejs from "../assets/nodejs.png"
import expressjs from "../assets/expressjs.png"
import mongodb from "../assets/mongodb.png"
import git from "../assets/git.png"
import github from "../assets/github.png"
import postman from "../assets/postman.webp"

const skills = [
  { name: "JavaScript", icon: javascript},
  { name: "Java", icon: java},
  { name: "Python", icon: python },
  { name: "C++", icon: cpp },
  { name: "React.js", icon: react },
//   { name: "HTML5", icon: html },
//   { name: "CSS3", icon: css },
  { name: "Node.js", icon: nodejs },
  { name: "Express.js", icon: expressjs },
  { name: "MongoDB", icon: mongodb },
  { name: "MySQL", icon: mysql },
  { name: "Git", icon: git},
  { name: "GitHub", icon: github },
  { name: "Postman", icon: postman },
];

const Skills = () => {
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
        threshold: 0.2, // Trigger when 20% of section is visible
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
    <section id="skills" className="skills-section" ref={sectionRef}>
      <div className="skills-container">

        <h2 className={`skills-heading ${isVisible ? 'visible' : ''}`}>
          Technical Skills
        </h2>

        <div className="skills-random">
          {skills.map((skill, index) => (
            <div
              key={index}
              className={`skill-chip ${isVisible ? 'visible' : ''}`}
              style={{
                animationDelay: `${index * 0.2}s`
              }}
            >
              <img src={skill.icon} alt={skill.name} />
              <span>{skill.name}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;