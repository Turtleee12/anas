import React from "react";
import heroImage from "../assets/herro.png";

export default function About() {
  return (
    <div className="about-page">
      <h1 className="about-title">About Me</h1>

      <div className="main-layout">
        <div className="biodata-section">
          <h2 className="section-title">Biodata Lengkap</h2>
          <div className="biodata-list">
            <div className="biodata-item">
              <span className="biodata-label">Nama Lengkap:</span>
              <span className="biodata-value">Muhannas</span>
            </div>
            <div className="biodata-item">
              <span className="biodata-label">Domisili:</span>
              <span className="biodata-value">Manokwari</span>
            </div>
            <div className="biodata-item">
              <span className="biodata-label">Pendidikan Terakhir:</span>
              <span className="biodata-value">SMA</span>
            </div>
            <div className="biodata-item">
              <span className="biodata-label">Pengalaman Relevan:</span>
              <span className="biodata-value">Sebagai Mahasiswa IT</span>
            </div>
          </div>
        </div>

        <div className="profile-section">
          <div className="profile-image-container">
            <img src={heroImage} alt="Muhannas - Profile" className="profile-image" />
          </div>
        </div>

        <div className="skills-section">
          <h2 className="section-title">Skills & Keahlian</h2>
          <div className="skills-list">
            <div className="skill-item">
              <h4>HTML5 & CSS3</h4>
              <p>Membangun struktur web yang semantik dan responsif.</p>
            </div>
            <div className="skill-item">
              <h4>JavaScript (ES6+)</h4>
              <p>Membuat logika dan interaksi web yang dinamis.</p>
            </div>
            <div className="skill-item">
              <h4>Framework/Library</h4>
              <p>React.js, Vue.js, dan Tailwind CSS.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}