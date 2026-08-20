import { useState } from "react";
import "./App.css";
import portrait from "./Components/Css/meet2.png";

const projects = [
  {
    number: "01",
    title: "Job Portal",
    type: "MERN STACK",
    copy: "A job marketplace with JWT-based access, role-specific experiences, job search, applications, profile management, and resume uploads.",
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    number: "02",
    title: "Bill Splitter",
    type: "FULL-STACK APP",
    copy: "A polished expense-sharing app with precise group calculations, transaction APIs, and secure storage for bills and histories.",
    tags: ["React", "Express", "MongoDB"],
  },
  {
    number: "03",
    title: "Event Platform",
    type: "MERN STACK",
    copy: "An end-to-end event platform for creating events, managing registrations, ticket bookings, and attendee access.",
    tags: ["React", "REST APIs", "JWT"],
  },
  {
    number: "04",
    title: "Food Ordering",
    type: "FRONTEND EXPERIENCE",
    copy: "A responsive food-ordering interface built around effortless menu browsing, cart management, and mobile usability.",
    tags: ["React", "HTML", "CSS"],
  },
];

const skills = [
  "React.js",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "AWS",
  "Azure",
  "Python",
  "Git / GitHub",
  "REST APIs",
];

export const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <a href="#home" className="brand" onClick={closeMenu}>
          MS<span>.</span>
        </a>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`} />
        </button>
        <nav className={menuOpen ? "open" : ""}>
          {["About", "Experience", "Projects", "Skills", "Contact"].map(
            (item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
                {item}
              </a>
            ),
          )}
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy reveal">
            <p className="eyebrow">
              <span /> AVAILABLE FOR OPPORTUNITIES
            </p>
            <h1>
              Building digital
              <br />
              <em>experiences</em> that work.
            </h1>
            <p className="hero-lede">
              I’m Meet Sutariya, a full-stack developer focused on thoughtful
              interfaces, reliable APIs, and product experiences that feel
              effortless.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="button button-primary">
                Explore my work <i className="fa-solid fa-arrow-down" />
              </a>
              <a href="mailto:meetsutariya58@gmail.com" className="text-link">
                Let’s talk{" "}
                <i className="fa-solid fa-arrow-up-right-from-square" />
              </a>
            </div>
          </div>
          <div className="hero-art reveal reveal-delay">
            <div className="orb orb-one" />
            <div className="orb orb-two" />
            <div className="portrait-frame">
              <img src={portrait} alt="Meet Sutariya" />
              <div className="portrait-label">
                <span>FULL-STACK</span>
                <span>DEVELOPER</span>
              </div>
            </div>
            <div className="floating-chip chip-code">&lt;/&gt; clean code</div>
            <div className="floating-chip chip-stack">MERN stack</div>
          </div>
          <a className="scroll-cue" href="#about">
            SCROLL TO DISCOVER <span />
          </a>
        </section>

        <section className="intro section" id="about">
          <p className="section-index">01 / ABOUT ME</p>
          <div className="intro-grid">
            <h2>
              I turn complex ideas into <em>clear, useful</em> software.
            </h2>
            <div>
              <p>
                I work across the full development lifecycle—from responsive
                frontends to backend API design, databases, and cloud
                deployment. My approach combines a detail-oriented product
                mindset with a strong analytical foundation.
              </p>
              <p>
                Currently pursuing an M.Sc. in Machine Learning and Data
                Analytics at Aalen University, I’m always looking for new ways
                to build smarter, more dependable systems.
              </p>
              <a className="text-link" href="#contact">
                Get in touch <i className="fa-solid fa-arrow-right" />
              </a>
            </div>
          </div>
          <div className="stats">
            <div>
              <strong>
                1.5<span>+</span>
              </strong>
              <p>Years of industry experience</p>
            </div>
            <div>
              <strong>04</strong>
              <p>Featured full-stack projects</p>
            </div>
            <div>
              <strong>
                12<span>+</span>
              </strong>
              <p>Core tools & technologies</p>
            </div>
          </div>
        </section>

        <section className="experience section" id="experience">
          <p className="section-index">02 / EXPERIENCE</p>
          <h2>
            Where I’ve <em>made an impact.</em>
          </h2>
          <div className="timeline">
            <article>
              <div className="timeline-date">JUN 2024 — JAN 2025</div>
              <div>
                <p className="role">FULL STACK DEVELOPER</p>
                <h3>
                  PropX Infotech <span>India</span>
                </h3>
                <p>
                  Shipped full-stack features across React, Node.js, Express.js,
                  and MongoDB. Built RESTful APIs, authentication, data
                  validation, and reliable CRUD workflows while collaborating in
                  an Agile team.
                </p>
              </div>
              <i className="fa-solid fa-arrow-up-right-from-square" />
            </article>
            <article>
              <div className="timeline-date">MAY 2023 — MAY 2024</div>
              <div>
                <p className="role">FULL STACK WEB DEVELOPER INTERN</p>
                <h3>
                  BVM Infotech <span>India</span>
                </h3>
                <p>
                  Developed full-stack features, tested REST APIs, and
                  integrated frontend components with backend services and
                  databases in a collaborative Git-based workflow.
                </p>
              </div>
              <i className="fa-solid fa-arrow-up-right-from-square" />
            </article>
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-heading">
            <div>
              <p className="section-index">03 / SELECTED WORK</p>
              <h2>
                A few things I’ve <em>built.</em>
              </h2>
            </div>
            <p>
              Designed to solve practical problems with intuitive user flows,
              secure foundations, and responsive detail.
            </p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article
                className={`project-card card-${index + 1}`}
                key={project.title}
              >
                <div className="card-top">
                  <span>{project.number}</span>
                  <i className="fa-solid fa-arrow-up-right-from-square" />
                </div>
                <div className="card-mark">
                  {project.title
                    .split(" ")
                    .map((word) => word[0])
                    .join("")}
                </div>
                <div>
                  <p className="project-type">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p>{project.copy}</p>
                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills section" id="skills">
          <p className="section-index">04 / TOOLBOX</p>
          <div className="skills-grid">
            <div>
              <h2>
                Technology that brings ideas <em>to life.</em>
              </h2>
              <p>
                My primary focus is modern JavaScript development, complemented
                by cloud platforms, databases, and data-analysis tools.
              </p>
            </div>
            <div className="skill-list">
              {skills.map((skill, index) => (
                <span key={skill} style={{ "--i": index }}>
                  {skill}
                  <i className="fa-solid fa-arrow-up-right-from-square" />
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-panel">
            <p className="section-index">05 / CONTACT</p>
            <h2>
              Let’s create
              <br />
              something <em>meaningful.</em>
            </h2>
            <p>
              Have a role, project, or idea in mind? I’d love to hear about it.
            </p>
            <a className="contact-email" href="mailto:meetsutariya58@gmail.com">
              meetsutariya58@gmail.com <i className="fa-solid fa-arrow-right" />
            </a>
            <div className="socials">
              <a
                href="https://www.linkedin.com/in/meets5800/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/meets5800"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <a href="#home" className="brand">
          MS<span>.</span>
        </a>
        <p>
          © {new Date().getFullYear()} Meet Sutariya. Designed & built with
          intent.
        </p>
        <a href="#home">
          BACK TO TOP <i className="fa-solid fa-arrow-up" />
        </a>
      </footer>
    </div>
  );
};
