import React from "react";
import ProjectCard from "./ProjectCard";
import "../styles/Projects.css";

// 🔹 Import project screenshots
import causeConnectImg from "../assets/causeconnect.png";
import wigglesImg from "../assets/wiggles.png";
import studyNotionImg from "../assets/studynotion.png";

const Projects = () => {
  const projects = [
    {
      title: "CauseConnect",
      description:
        "A community-driven platform designed to connect people with social causes. Users can explore initiatives, participate in discussions, and collaborate to create real-world impact.",
      impact: "Built for social impact awareness and community engagement",
      techStack: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
      github: "https://github.com/Tamanna-Aggarwal-2004/Cause-Connect",
      live: "https://cause-connect-tcyz.vercel.app/",
      image: causeConnectImg,
    },
    {
      title: "Wiggles",
      description:
        "A full-stack pet management and social platform where users can create pet profiles, share posts, and interact with other pet owners securely.",
      impact: "Enhanced user engagement through profile-based interactions",
      techStack: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
      github: "https://github.com/Tamanna-Aggarwal-2004/Wiggles",
      live: "https://wiggles-xi.vercel.app/",
      image: wigglesImg,
    },
    {
      title: "StudyNotion",
      description:
        "An e-learning platform enabling students to enroll in courses, track progress, and access structured learning content. Includes authentication and role-based access.",
      impact: "Designed to support structured online learning workflows",
      techStack: ["React", "Node.js", "Express.js", "MongoDB", "Razorpay"],
      github: "https://github.com/Tamanna-Aggarwal-2004/Study-Notion",
      live: "https://study-notion-2j96.vercel.app/",
      image: studyNotionImg,
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">

        <h2 className="projects-heading">Featured Projects</h2>
        <p className="projects-subheading">
          Real-world applications showcasing full-stack development
        </p>

        <div className="projects-list">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
