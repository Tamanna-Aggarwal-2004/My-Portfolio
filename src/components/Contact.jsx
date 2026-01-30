import React from "react";
import "../styles/Contact.css";

const Contact = () => {
  const contactLinks = [
    {
      platform: "Email",
      value: "gmail",
      link: "mailto:aggarwaltamanna168@gmail.com",
      icon: "📧",
    },
    {
      platform: "LinkedIn",
      value: "LinkedIn",
      link: "https://www.linkedin.com/in/tamanna-aggarwal-4a1102327/",
      icon: "💼",
    },
    {
      platform: "GitHub",
      value: "Github",
      link: "https://github.com/Tamanna-Aggarwal-2004",
      icon: "💻",
    },
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">

        <h2 className="contact-heading">Let’s Connect</h2>

        <p className="contact-subheading">
          Open to internship and entry-level opportunities
        </p>

        <div className="contact-grid">
          {contactLinks.map((contact, index) => (
            <a
              key={index}
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <div className="contact-icon">{contact.icon}</div>

              <h3 className="contact-title">{contact.platform}</h3>

              <p className="contact-value">{contact.value}</p>
            </a>
          ))}
        </div>

        <div className="contact-footer">
          <p>Built with React.js & Tailwind CSS</p>
        </div>

      </div>
    </section>
  );
};

export default Contact;
