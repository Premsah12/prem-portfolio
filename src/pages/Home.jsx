
import { useState, useRef } from "react";


import MatrixStrip from "../components/MatrixStrip";
import CubeLoader from "../components/CubeLoader";
import "../styles/home.css";

export default function Home() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <>
      {/* MATRIX STRIP – just below header */}
      <MatrixStrip />

      <main className="home">
        {/* HERO SECTION */}
        <section className="hero">
          <div className="hero-split">

            {/* LEFT SIDE */}
            <div className="hero-text">
              <div className="cube-center">
                <CubeLoader />
              </div>

              <h1 className="hero-name">Prem Sah</h1>

              <h2 className="hero-role typing">
                Final Year B.Tech Student | Frontend Developer
              </h2>

              <p className="hero-desc">
                I design and develop modern, responsive, and user-focused web
                applications using contemporary frontend technologies. I enjoy
                transforming ideas into clean, scalable, and engaging digital
                experiences with strong attention to performance and usability.
              </p>

              <div className="hero-actions">
                <a href="/projects" className="btn primary">
                  View Projects
                </a>
                <a
                  href="/premsah_resume.pdf"
                  download
                  className="btn outline"
                >
                  Download Resume
                </a>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="hero-image">
              <img
                src="/designer-vs-coder.webp"
                alt="Designer vs Coder"
              />
            </div>

          </div>
        </section>
        {/* CERTIFICATIONS */}
        <section className="section reveal">
  <h3 className="section-title">Certifications</h3>

  <div className="cert-grid">

    {[
      {
        img: "/certificates/techno-exponent-internship.jpg",
        title: "Industry Internship – MERN Stack",
        desc: "Completed an industry internship at Techno Exponent, working on a real-world P2P E-Commerce platform with AI integration using the MERN stack."
      },
      {
        img: "/certificates/tata-crucible.jpg",
        title: "Tata Crucible Campus Quiz 2025",
        desc: "Participated in the Tata Crucible Campus Quiz 2025 (Prelims Level 1), demonstrating analytical thinking and problem-solving skills."
      },
      {
        img: "/certificates/adobe-hackathon.jpg",
        title: "Adobe India Hackathon – Round 1",
        desc: "Participated in Round 1 (MCQ + Coding) of the Adobe India Hackathon organised via Unstop."
      }
    ].map((cert, index) => (
      <div
        className="cert-card"
        key={index}
        onClick={() => setActiveCert(cert.img)}
      >
        <img src={cert.img} alt={cert.title} />
        <h4>{cert.title}</h4>
        <p className="cert-desc">{cert.desc}</p>
      </div>
    ))}

  </div>
</section>
{/* SKILLS */}
<section className="section reveal">
  <h3 className="section-title">Skills</h3>

  <div className="skills-marquee">
    <div className="skills-track">
      {[
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Tailwind CSS",
        "Bootstrap",
        "Node.js",
        "Express.js",
        "Java",
        "Git & GitHub",
        "Postman",
        "REST APIs"
      ].concat([
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Tailwind CSS",
        "Bootstrap",
        "Node.js",
        "Express.js",
        "Java",
        "Git & GitHub",
        "Postman",
        "REST APIs"
      ]).map((skill, index) => (
        <span key={index} className="skill-pill">
          {skill}
        </span>
      ))}
    </div>
  </div>
</section>



        {/* SCROLL INDICATOR */}
        <div className="scroll-indicator">
          <span></span>
        </div>
        {activeCert && (
  <div className="cert-modal" onClick={() => setActiveCert(null)}>
    <img src={activeCert} alt="Certificate Preview" />
    <span className="close-btn">&times;</span>
  </div>
)}
{/* JOURNEY */}
{/* JOURNEY */}
{/* JOURNEY */}
<section className="section reveal">
  <h3 className="section-title">My Journey</h3>

  <div className="journey-interactive">

    {[
      {
        title: "B.Tech – Computer Science",
        desc: "Currently pursuing my B.Tech in Computer Science at Brainware University. Built strong foundations in DSA, OS, and Web Development while working on real-world projects."
      },
      {
        title: "Industry Internship – MERN Stack",
        desc: "Completed internship at Techno Exponent, contributing to a P2P E-Commerce platform with AI integration using the MERN stack in an agile environment."
      },
      {
        title: "Frontend Development & Advanced Projects",
        desc: "Developed scalable React applications, 3D visualizations using Three.js, and offline-first web apps focusing on performance and user experience."
      }
    ].map((item, index, array) => (
      <div key={index}>

        <div className="journey-item">
          <h4>{item.title}</h4>
          <p className="journey-desc">{item.desc}</p>
        </div>

        {index !== array.length - 1 && (
          <div className="journey-arrow">↓</div>
        )}

      </div>
    ))}

  </div>
</section>
{/* PROJECTS PREVIEW */}
<section className="section reveal">
  <h3 className="section-title">Featured Projects</h3>

  <div className="project-grid">

    <div className="project-card">
      <h3>P2P E-Commerce Platform</h3>
      <p>
        Peer-to-peer buying and selling platform developed during
        industry internship.
      </p>
      <span>MERN Stack</span>
    </div>

    <div className="project-card">
      <h3>Online Voting System</h3>
      <p>
        Secure Java-based voting system with authentication and role-based access.
      </p>
      <span>Java • MySQL</span>
    </div>

    <div className="project-card">
      <h3>3D Solar System Simulation</h3>
      <p>
        Interactive 3D visualization of the solar system using modern web graphics.
      </p>
      <span>Three.js • JavaScript</span>
    </div>

  </div>

  <div style={{ marginTop: "40px" }}>
    <a href="/projects" className="btn primary">
      View All Projects
    </a>
  </div>
</section>


      </main>
    </>
  );
}
