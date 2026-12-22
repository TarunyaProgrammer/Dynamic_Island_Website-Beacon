import React from "react";
import { WaitlistBanner } from "./WaitlistBanner";
import { WaitlistNavbar } from "./WaitlistNavbar";
import { WaitlistHero } from "./WaitlistHero";
import { WaitlistCards } from "./WaitlistCards";
import { WaitlistFloatingDock } from "./WaitlistFloatingDock";
import { WaitlistFooter } from "./WaitlistFooter";
const githubUrl = "https://github.com/TarunyaProgrammer/Dynamic_Island";

export const WaitlistPage: React.FC = () => {
  return (
    <div className="beacon-page-root">
      {/* 1. Top Solar Amber Announcement Bar */}
      <WaitlistBanner />

      {/* 2. Minimalist Sticky Navbar */}
      <WaitlistNavbar githubUrl={githubUrl} />

      {/* 3. Section 1: Pitch Black Hero (Side-by-Side Typography & Angled 3D MacBook) */}
      <main>
        <WaitlistHero githubUrl={githubUrl} />

        {/* 4. Section 2: Crisp White Editorial Proof Section with 4 Tall Cards */}
        <WaitlistCards githubUrl={githubUrl} />
      </main>

      {/* 5. Minimalist Swiss Footer */}
      <WaitlistFooter githubUrl={githubUrl} />

      {/* 6. Persistent Floating Bottom Dock */}
      <WaitlistFloatingDock githubUrl={githubUrl} />
    </div>
  );
};
