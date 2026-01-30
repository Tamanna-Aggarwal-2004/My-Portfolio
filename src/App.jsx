import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import "./App.css"; // Make sure to import the CSS file

function App() {
  return (
    <div className="app-root">
      {/* Navigation */}
      <Navbar />

      {/* ❄ Snow Background */}
      <div className="snowflakes" aria-hidden="true">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="snowflake"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${3 + Math.random() * 4}s`,
              animationDelay: `${Math.random() * 5}s`,
              fontSize: `${10 + Math.random() * 12}px`,
              opacity: Math.random() * 0.6 + 0.3,
            }}
          >
            •
          </div>
        ))}
      </div>

      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </div>
  );
}

export default App;