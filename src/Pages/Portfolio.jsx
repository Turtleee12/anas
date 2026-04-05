import React from "react";
import projects from "../Data/Projects.js";
import ProjectCard from "../Components/Projectcard.jsx";

export default function Portfolio() {
  return (
    <div className="portfolio-page">
      <h1 className="portfolio-title">My Projects</h1>
      <div className="grid">
        {projects.map((p) => (
          <ProjectCard key={p.id} title={p.title} image={p.image} />
        ))}
      </div>
    </div>
  );
}