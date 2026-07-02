import React, { useState } from "react";

// Image asset tracking imports
import sasibusCardImg from "../assets/sasibus-card.jpg";
import vigneswaraCardImg from "../assets/vigneswara-card.jpg";
import maxzenCardImg from "../assets/maxzen-card.jpg";

export default function ProjectsAndProcess() {
  // Manage which project's case study is active (Defaults to "Sasibus")
  const [activeProject, setActiveProject] = useState("Sasibus");

  const projectCards = [
    {
      title: "Sasibus",
      category: "UI/UX Design",
      image: sasibusCardImg,
    },
    {
      title: "Vigneswara Digitals",
      category: "UI/UX Design",
      image: vigneswaraCardImg,
    },
    {
      title: "Maxzen SMS",
      category: "UI/UX Design",
      image: maxzenCardImg,
    },
  ];

  // Case study content mapping tracking data from image_5ffeb1.png and image_600179.png
  const caseStudies = {
    "Sasibus": {
      heading: "Project Case study – Bus Booking Platform",
      description: "Designed the Sasibus bus booking platform includes both a responsive website and a mobile application enabling users to search buses, book tickets, manage reservations, and oversee day-to-day transport operations through dedicated dashboards.",
      image: sasibusCardImg,
      iconBg: "bg-[#EBE7FC]",
      iconColor: "text-[#7A59D3]",
      behanceUrl: "https://www.behance.net/gallery/YOUR_SASIBUS_PROJECT_ID",
      metrics: [
        {
          title: <>Reduced Booking Steps <br /> by 40%</>,
          icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3M4 5h16" />
            </svg>
          )
        },
        {
          title: <>Improved user <br /> engagement by 35%</>,
          icon: (
            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
              <path d="M16.5 13c-1.2 0-3.07.34-4.5 1-1.43-.67-3.3-1-4.5-1C5.33 13 1 15.17 1 17.5V20h15v-2.5c0-2.33-4.33-4.5-6.5-4.5zM9 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm7.5 2c.4 0 .75.05 1 .12 1.33.67 2.5 1.83 2.5 3.38V20h3v-2.5c0-2.14-3.7-4.14-6.5-4.5zM16 11c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z" />
            </svg>
          )
        },
        {
          title: <>Created a scalable <br /> design systems</>,
          icon: (
            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
            </svg>
          )
        }
      ]
    },
    "Vigneswara Digitals": {
      heading: "Project Case study – Vigneswara Digitals",
      description: "The studio required a professional online presence to effectively display its photography work and services. Existing platforms lacked a structured portfolio, clear service information, and an easy way for customers to contact the studio or request bookings.",
      image: vigneswaraCardImg,
      iconBg: "bg-[#FCEBD4]",
      iconColor: "text-[#B07334]",
      behanceUrl: "https://www.behance.net/gallery/YOUR_vigensh_PROJECT_ID",
      metrics: [
        {
          title: "Used clean layouts with large, high-quality visuals.",
          icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <rect x="3" y="5" width="18" height="14" rx="3" />
              <path strokeLinecap="round" d="M7 9h6M7 13h4M16 9h1v4h-1z" />
            </svg>
          )
        },
        {
          title: "Designed responsive and accessible interfaces.",
          icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 4v8l-7 4-7-4V7l7-4z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v8m0 0l7 4m-7-4L5 15" />
            </svg>
          )
        },
        {
          title: "Simplified navigation using clear page hierarchy.",
          icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 4v16M7 4L4 7m3-3l3 3M13 8h7M13 12h5M13 16h7" />
            </svg>
          )
        }
      ]
    },
    "Maxzen SMS": {
      heading: "Project Case study – Maxzen SMS",
      description: "MaxZen School Management System is a comprehensive web-based platform designed to simplify and digitize daily school operations. The system enables administrators, teachers, students, and parents to manage academic and administrative activities through a centralized dashboard.",
      image: maxzenCardImg,
      iconBg: "bg-[#D3E5F7]",
      iconColor: "text-[#2B6CB0]",
      behanceUrl: "https://www.behance.net/gallery/YOUR_maxsms_PROJECT_ID",
      metrics: [
        {
          title: "Dashboard with academic and administrative insights.",
          icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          )
        },
        {
          title: "Student admission and profile management.",
          icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          )
        },
        {
          title: "Fee management and payment tracking.",
          icon: (
            <span className="text-2xl font-bold font-sans">₹</span>
          )
        }
      ]
    }
  };

  const activeData = caseStudies[activeProject] || caseStudies["Sasibus"];

  const processSteps = [
    { id: "01", label: "Discover &\nResearch", icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg> },
    { id: "02", label: "Define\nProblem", icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></svg> },
    { id: "03", label: "Wireframing", icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path strokeLinecap="round" d="M7 9h4M7 13h3M15 9h2v6h-2z" /></svg> },
    { id: "04", label: "UI Design", icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3L4 11.636V21h16v-9.364L12 3z" /><circle cx="12" cy="13" r="2" /></svg> },
    { id: "05", label: "Prototyping", icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><rect x="14" y="5" width="6" height="14" rx="2" /><circle cx="7" cy="12" r="2" /><path strokeLinecap="round" d="M9 12h5" /></svg> },
    { id: "06", label: "User\nTesting", icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path strokeLinecap="round" d="M5 20c0-3.866 3.134-7 7-7s7 3.134 7 7" /></svg> },
    { id: "07", label: "Final\nHandoff", icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg> }
  ];

  return (
    <div className="w-full bg-white font-sans text-[#2D3134] space-y-24 py-16 md:py-24">
      
      {/* ========================================================================= */}
      {/* MY PROJECTS GRID SECTION                                                 */}
      {/* ========================================================================= */}
      <section id="projects" className="max-w-7xl mx-auto px-8 md:px-16">
        {/* Title container with space-between positioning */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <span className="w-3.5 h-3.5 bg-[#7A59D3] rounded-full inline-block shrink-0"></span>
            <h2 className="text-[36px] md:text-[42px] font-bold tracking-tight text-[#2D3134]">
              My Projects
            </h2>
          </div>
          
          {/* Explore All Button on the right hand side */}
          <a
  href="https://www.behance.net/niharikalingam"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#7A59D3] hover:bg-[#6342BD] text-white font-semibold transition-all duration-200 shadow-sm hover:shadow-md group"
>
  Explore All
  <svg
    className="w-4 h-4 transition-transform group-hover:translate-x-1"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    strokeWidth={2.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M5 12h14m-6-6 6 6-6 6"
    />
  </svg>
</a>
          {/* <a 
            href="https://www.behance.net/niharikalingam" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm md:text-base font-bold text-[#7A59D3] hover:text-[#6342BD] transition-colors group"
          >
            Explore All
            <svg 
              className="w-4 h-4 transform transition-transform group-hover:translate-x-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </a> */}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projectCards.map((project, idx) => {
            const isSelected = activeProject === project.title;
            return (
              <div 
                key={idx} 
                className={`bg-white rounded-[24px] border p-4 shadow-sm transition-all duration-300 flex flex-col ${
                  isSelected ? 'border-[#7A59D3] ring-2 ring-[#7A59D3]/10 shadow-md' : 'border-gray-100 hover:shadow-md'
                }`}
              >
                <div className="w-full bg-[#A3C1AD]/20 rounded-[20px] overflow-hidden aspect-[4/3] flex items-center justify-center">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    onError={(e) => {
                      e.target.className = "w-full h-full bg-slate-100 flex items-center justify-center text-xs text-gray-400";
                    }}
                  />
                </div>

                <div className="flex items-center justify-between mt-6 px-2 mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-[#111111]">{project.title}</h3>
                    <p className="text-sm font-medium text-gray-500 mt-1">{project.category}</p>
                  </div>
                  
                  <button
                    onClick={() => setActiveProject(project.title)}
                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 shadow-sm ${
                      isSelected
                        ? 'bg-[#6342BD] text-white scale-95'
                        : 'bg-[#7A59D3] hover:bg-[#6342BD] text-white'
                    }`}
                    title={`View ${project.title} Case Study`}
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 12h14m-6-6 6 6-6 6"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* CASE STUDY DETAIL HERO BLOCK WITH BOTTOM EXPLORE BUTTON                  */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-8 md:px-16 pt-6 transition-all duration-500 space-y-16">
        <div>
          <h2 className="text-[28px] md:text-[34px] font-bold text-[#111111] tracking-tight mb-6">
            {activeData.heading}
          </h2>

          <p className="max-w-6xl text-base md:text-[18px] text-gray-700 font-normal leading-relaxed">
            {activeData.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Key Metric Rows */}
          <div className="lg:col-span-5 space-y-10">
            {activeData.metrics.map((metric, metricIdx) => (
              <div key={metricIdx} className="flex items-center gap-5 transition-all duration-300">
                <div className={`w-[64px] h-[64px] ${activeData.iconBg} ${activeData.iconColor} rounded-2xl flex items-center justify-center shrink-0`}>
                  {metric.icon}
                </div>
                <div className="pt-1">
                  <h4 className="text-[18px] md:text-[20px] font-bold text-[#111111] leading-snug">
                    {metric.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>

          {/* Presentation Mockups Display Canvas */}
          <div className="lg:col-span-7 flex justify-center relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-[85%] bg-[#7A59D3]/5 rounded-full z-0 pointer-events-none"></div>
            
            <img 
              key={activeProject} 
              src={activeData.image} 
              alt={`${activeProject} case study platform mockups presentation`} 
              className="w-full max-w-[640px] h-auto object-contain z-10 relative"
              onError={(e) => {
                e.target.className = "w-full max-w-[480px] h-48 bg-gray-50 border border-dashed rounded-2xl flex items-center justify-center text-xs text-gray-400";
              }}
            />
          </div>
        </div>

        {/* Center-aligned Individual Project Behance Exploration Link at the end of the study */}
        {/* Center-aligned Individual Project Behance Exploration Link at the end of the study */}
<div className="w-full flex justify-center pt-4">
  <a 
    href={activeData.behanceUrl || "https://www.behance.net/niharikalingam"}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center justify-center bg-[#7A59D3] hover:bg-[#6342BD] text-white px-8 py-3.5 rounded-full font-bold text-base shadow-sm hover:shadow transition-all duration-200 group gap-2"
  >
    Explore Full Case Study
    <svg 
      className="w-5 h-5 transform transition-transform group-hover:translate-x-1" 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24" 
      strokeWidth={2.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  </a>
</div>
        {/* <div className="w-full flex justify-center pt-4">
          <a 
            href="https://www.behance.net/niharikalingam"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#7A59D3] hover:bg-[#6342BD] text-white px-8 py-3.5 rounded-full font-bold text-base shadow-sm hover:shadow transition-all duration-200 group gap-2"
          >
            Explore Full Case Study
            <svg 
              className="w-5 h-5 transform transition-transform group-hover:translate-x-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </a>
        </div> */}
      </section>

      {/* ========================================================================= */}
      {/* MY DESIGN PROCESS TIMELINE SECTION                                       */}
      {/* ========================================================================= */}
      <section id="process" className="max-w-7xl mx-auto px-8 md:px-16 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-4 mb-16 min-w-[1024px]">
          <span className="w-3.5 h-3.5 bg-[#7A59D3] rounded-full inline-block shrink-0"></span>
          <h2 className="text-[36px] md:text-[42px] font-bold tracking-tight text-[#2D3134]">
            My Design Process
          </h2>
        </div>

        <div className="flex items-start justify-between relative min-w-[1024px] px-4">
          {processSteps.map((step, index) => (
            <div key={index} className="flex flex-col items-center flex-1 relative group">
              <div className="w-24 h-24 rounded-full border border-[#7A59D3]/35 bg-white flex items-center justify-center text-[#7A59D3] relative z-10 transition-all duration-300 group-hover:border-[#7A59D3] group-hover:bg-[#EBE7FC]/20">
                {step.icon}
              </div>

              {index < processSteps.length - 1 && (
                <div className="absolute top-12 left-[calc(50%+48px)] w-[calc(100%-96px)] h-0 border-t-2 border-dashed border-purple-200 z-0 pointer-events-none"></div>
              )}

              <div className="mt-6 text-center max-w-[130px] px-1 space-y-2">
                <span className="block text-xl font-bold text-[#7A59D3] tracking-wide">
                  {step.id}
                </span>
                <p className="text-[15px] font-bold text-[#2D3134] leading-tight whitespace-pre-line">
                  {step.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}