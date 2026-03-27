import { useState } from "react";
import "../styles/projects.css";

export default function Projects() {
  const [showAll, setShowAll] = useState(false);

  const projects = [
    {
      title: "Fitness Club Management System",
      desc: "Frontend for a full-stack application including member management and lifestyle tracking.",
      tech: "React • JavaScript • CSS",
      github: "https://github.com/YOUR_USERNAME/fitness-club"
    },
    {
      title: "P2P E-Commerce Platform",
      desc: "Peer-to-peer buying and selling platform developed during industry internship.",
      tech: "MERN Stack",
      github: "https://github.com/YOUR_USERNAME/p2p-ecommerce"
    },
    {
      title: "Online Voting System",
      desc: "Secure Java-based voting system with authentication.",
      tech: "Java • MySQL",
      github: "https://github.com/Premsah12/Online-Voting-System"
    },
    {
      title: "BudgetBox (Offline-First App)",
      desc: "Personal budgeting app that works without internet and syncs later.",
      tech: "JavaScript • IndexedDB",
      github: "https://github.com/YOUR_USERNAME/budgetbox"
    },
    {
      title: "3D Solar System Simulation",
      desc: "Interactive 3D visualization of the solar system.",
      tech: "Three.js • JavaScript",
      github: "https://github.com/YOUR_USERNAME/solar-system"
    },
  ];

  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section className="projects container reveal">
      <h1 className="section-title">Projects</h1>

      <div className="project-grid">
        {visibleProjects.map((project, index) => (
          <div key={index} className="project-card large">
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
            <span>{project.tech}</span>
          </div>
        ))}
      </div>

      {!showAll && (
        <div className="see-more-wrapper">
          {/* Uiverse.io Tailwind Button */}
          <button
  onClick={() => setShowAll(true)}
  className="group relative bg-neutral-800 h-16 w-64 border border-neutral-600 text-left p-3 text-gray-50 text-base font-bold rounded-lg overflow-hidden
  duration-500 hover:border-rose-300 underline underline-offset-2 hover:underline-offset-4 hover:text-rose-300
  before:absolute before:content-[''] before:w-12 before:h-12 before:bg-violet-500 before:rounded-full before:blur-lg
  before:right-1 before:top-1 before:z-10 before:duration-500
  after:absolute after:content-[''] after:w-20 after:h-20 after:bg-rose-300 after:rounded-full after:blur-lg
  after:right-8 after:top-3 after:z-10 after:duration-500
  hover:before:right-12 hover:before:-bottom-8 hover:before:blur
  hover:after:-right-8"
>
  See more
</button>

        </div>
      )}
    </section>
  );
}
