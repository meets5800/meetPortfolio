import { useEffect, useState } from "react";
import { Header } from "./Header";
import "./Css/projects.css";

const projects = [
  { title: "Job Portal", stack: "React.js · Node.js · Express.js · MongoDB", text: "A full-stack platform for job seekers and recruiters, featuring JWT authentication, role-based access, job postings, applications, profile management, search, filtering, and resume uploads." },
  { title: "Bill Splitter", stack: "React.js · Node.js · MongoDB", text: "A responsive expense-splitting application with accurate shared-expense calculations, REST APIs for transaction processing, and MongoDB schemas for profiles, bills, and histories." },
  { title: "Online Food Ordering Website", stack: "React.js · HTML · CSS", text: "A responsive food-ordering experience with interactive menu browsing, item selection, cart management, and layouts designed to work consistently across devices." },
  { title: "Event Management Platform", stack: "React.js · Node.js · Express.js · MongoDB", text: "A full-stack event platform with secure role-based access, APIs for event creation, registrations, ticket bookings, user management, and event discovery." },
];

export const Projects = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => { document.title = "myPortfolio | Projects"; const timer = setTimeout(() => setVisible(true), 350); return () => clearTimeout(timer); }, []);
  return <div className="projectsmain"><Header /><main className={`projects-main ${visible ? "visiblee" : ""}`}>
    <h1 className="projects-title">Selected <span>Projects</span></h1>
    <p className="projects-intro">Full-stack applications focused on practical workflows, secure access, and responsive user experiences.</p>
    <section className="projects-grid">{projects.map((project) => <article className="project-card" key={project.title}><p className="project-stack">{project.stack}</p><h2>{project.title}</h2><p>{project.text}</p></article>)}</section>
  </main></div>;
};
