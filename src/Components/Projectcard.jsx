import React from "react";

export default function ProjectCard({ title, image }) {
  return (
    <div className="card-wrapper">
      <div className="card-container">
        <img src={image} alt={title} className="card-image" />
      </div>
      <div className="card-content">
        <h3>{title}</h3>
        <button className="card-button">View</button>
      </div>
    </div>
  );
}