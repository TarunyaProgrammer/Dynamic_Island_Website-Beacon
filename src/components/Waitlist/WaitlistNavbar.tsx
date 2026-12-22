import React from "react";

interface WaitlistNavbarProps {
  githubUrl: string;
}

export const WaitlistNavbar: React.FC<WaitlistNavbarProps> = ({ githubUrl }) => {
  return (
    <nav className="beacon-navbar" aria-label="Main Navigation">
      <a href="#" className="beacon-nav-logo">
        <img
          src="/logo.png"
          alt="Beacon Logo"
          className="beacon-logo-img"
        />
        <span className="beacon-logo-text">BEACON</span>
      </a>

      <ul className="beacon-nav-links">
        <li>
          <a href="#surfaces">SURFACES</a>
        </li>
        <li>
          <a href="#models">PROGRESS MODELS</a>
        </li>
        <li>
          <a href="#engineering">ENGINEERING</a>
        </li>
        <li>
          <a href="/about">ABOUT</a>
        </li>
        <li>
          <a href="/contact">CONTACT</a>
        </li>
        <li>
          <a href="https://x.com/tarunyakesh" target="_blank" rel="noopener noreferrer">
            @TARUNYAKESH
          </a>
        </li>
      </ul>

      <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="beacon-nav-cta">DOWNLOAD FREE</a>
    </nav>
  );
};
