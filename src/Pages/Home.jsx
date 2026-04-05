import React from "react";
import { Link } from "react-router-dom";
import heroImage from "../assets/hero.png";

export default function Home() {
  return (
    <div className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Hi, I'm Muhannas 👋</h1>
          <p className="subtitle">Frontend Developer | React Specialist</p>
          <p className="description">
            Saya adalah seorang pengembang frontend yang bersemangat dengan keahlian khusus dalam React dan 
            teknologi web modern. Dengan pengalaman dalam membangun aplikasi web yang responsif dan interaktif, 
            saya selalu berusaha untuk menciptakan pengalaman pengguna yang luar biasa melalui kode yang bersih 
            dan efisien.
          </p>
          <div className="hero-buttons">
            <a href="/cv.txt" download className="btn btn-primary">
              Download CV
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 10V16M9 13L12 16L15 13M12 16L12 10" stroke="currentColor" strokeWidth="2" 
                strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M3 12C3 16.9706 7.02944 21 12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12Z" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </a>
            <Link to="/portfolio" className="btn btn-secondary">
              Lihat Proyek
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M13 6L19 12L13 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <img src={heroImage} alt="Muhannas - Frontend Developer" />
        </div>
      </div>
    </div>
  );
}
