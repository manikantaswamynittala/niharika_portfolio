import React, { useEffect, useState } from "react";

export default function Navbar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        threshold: 0.6,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const navClass = (id) =>
    `relative transition-all duration-300 ${
      active === id
        ? "text-[#635B9B] font-bold"
        : "text-black hover:text-[#635B9B]"
    }`;

  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
        
        {/* Left Side: Brand Logo */}
        <a href="#home" className="inline-block">
          <div className="text-[32px] font-bold tracking-tight text-[#635B9B] font-serif italic">
            Portfolio
          </div>
        </a>

        {/* Right Side: Navigation Links */}
        <nav className="flex items-center gap-10 text-lg font-semibold">
          <a href="#home" className={navClass("home")}>
            Home
            {active === "home" && (
              <span className="absolute left-0 -bottom-2 w-full h-[3px] bg-[#635B9B] rounded-full"></span>
            )}
          </a>

          <a href="#about" className={navClass("about")}>
            About
            {active === "about" && (
              <span className="absolute left-0 -bottom-2 w-full h-[3px] bg-[#635B9B] rounded-full"></span>
            )}
          </a>

          <a href="#projects" className={navClass("projects")}>
            Projects
            {active === "projects" && (
              <span className="absolute left-0 -bottom-2 w-full h-[3px] bg-[#635B9B] rounded-full"></span>
            )}
          </a>

          <a href="#process" className={navClass("process")}>
            Process
            {active === "process" && (
              <span className="absolute left-0 -bottom-2 w-full h-[3px] bg-[#635B9B] rounded-full"></span>
            )}
          </a>

          <a href="#contact" className={navClass("contact")}>
            Contact
            {active === "contact" && (
              <span className="absolute left-0 -bottom-2 w-full h-[3px] bg-[#635B9B] rounded-full"></span>
            )}
          </a>
        </nav>
      </div>
    </header>
  );
}