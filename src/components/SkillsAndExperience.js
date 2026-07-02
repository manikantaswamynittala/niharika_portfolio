import React from "react";

export default function SkillsAndExperience() {
  return (
    <div className="w-full text-[#2D3134] font-sans space-y-24 py-16 md:py-24">
      
      {/* ========================================================================= */}
      {/* EXPERIENCE SECTION (image_562b58.png)                                     */}
      {/* ========================================================================= */}
      <section id="experience" className="max-w-7xl mx-auto px-8 md:px-16">
        {/* Section Heading */}
        <div className="flex items-center gap-4 mb-16">
          <span className="w-3.5 h-3.5 bg-[#7A59D3] rounded-full inline-block shrink-0"></span>
          <h2 className="text-[36px] md:text-[42px] font-bold tracking-tight text-[#2D3134]">
            Experience
          </h2>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-5xl space-y-12">
          
          {/* Job Item 1 */}
          <div className="grid md:grid-cols-12 gap-6 relative">
            {/* Timeline Graphic Left Column */}
            <div className="md:col-span-1 flex flex-col items-center relative">
              <div className="w-[72px] h-[72px] bg-[#E3E0FD] rounded-full flex items-center justify-center text-[#7A59D3] z-10">
                {/* Profile/Suitcase Icon */}
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z" />
                  <circle cx="9" cy="12" r="1.5"/>
                </svg>
              </div>
              {/* Dotted Connecting Line */}
              <div className="absolute top-[72px] bottom-[-48px] w-0 border-l-2 border-dashed border-[#7A59D3]/60 z-0"></div>
            </div>

            {/* Role & Company Metadata */}
            <div className="md:col-span-4 pl-4 md:pl-0 pt-2 space-y-1">
              <h3 className="text-2xl font-bold text-[#111111]">UI/Ux Designer</h3>
              <p className="text-gray-500 font-medium text-base">2026 Apr – Present</p>
              <p className="text-xs font-bold text-black pt-1">
                <span className="text-gray-400 font-normal">at</span> Maxzen Tech
              </p>
            </div>

            {/* Description */}
            <div className="md:col-span-7 pl-4 md:pl-0 pt-3">
              <p className="text-lg text-gray-700 leading-relaxed font-normal">
                Leading Design for Websites and Mobile products, building design systems.
              </p>
            </div>
          </div>

          {/* Job Item 2 */}
          <div className="grid md:grid-cols-12 gap-6 relative pt-4">
            {/* Timeline Graphic Left Column */}
            <div className="md:col-span-1 flex flex-col items-center relative">
              <div className="w-[72px] h-[72px] bg-[#E3E0FD] rounded-full flex items-center justify-center text-[#7A59D3] z-10">
                {/* Profile/Suitcase Icon */}
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z" />
                  <circle cx="9" cy="12" r="1.5"/>
                </svg>
              </div>
            </div>

            {/* Role & Company Metadata */}
            <div className="md:col-span-4 pl-4 md:pl-0 pt-2 space-y-1">
              <h3 className="text-2xl font-bold text-[#111111] leading-tight">
                UI/Ux Designer <br /> Intern
              </h3>
              <p className="text-gray-500 font-medium text-base">2026 Jan – Mar</p>
              <p className="text-xs font-bold text-black pt-1">
                <span className="text-gray-400 font-normal">at</span> Maxzen Tech
              </p>
            </div>

            {/* Description */}
            <div className="md:col-span-7 pl-4 md:pl-0 pt-3">
              <p className="text-lg text-gray-700 leading-relaxed font-normal">
                Assisted in user-centered digital experiences for startups and enterprise clients.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* SKILLS & EXPERTISE SECTION (image_562c10.png)                              */}
      {/* ========================================================================= */}
      <section id="skills" className="max-w-7xl mx-auto px-8 md:px-16">
        {/* Section Heading */}
        <div className="flex items-center gap-4 mb-12">
          <span className="w-3.5 h-3.5 bg-[#7A59D3] rounded-full inline-block shrink-0"></span>
          <h2 className="text-[36px] md:text-[42px] font-bold tracking-tight text-[#2D3134]">
            Skills & Expertise
          </h2>
        </div>

        {/* 3-Column Card Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: UX Design */}
          <div className="bg-[#FAF9FD] rounded-3xl p-10 border border-gray-100/50 flex flex-col items-center text-center shadow-sm">
            <div className="w-[72px] h-[72px] bg-[#E3E0FD] rounded-full flex items-center justify-center text-[#7A59D3] mb-8">
              {/* Wireframe Card Icon */}
              <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="16" rx="3" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h4M7 12h8" />
              </svg>
            </div>
            <h3 className="text-[22px] font-bold text-[#111111] mb-6">UX Design</h3>
            <ul className="space-y-4 text-[15px] font-medium text-gray-700">
              <li>User Research</li>
              <li>User Personas</li>
              <li>User Journey Maps</li>
              <li>Information Architecture</li>
              <li>Wireframing</li>
              <li>Usability Testing</li>
            </ul>
          </div>

          {/* Card 2: UI Design */}
          <div className="bg-[#FAF9FD] rounded-3xl p-10 border border-gray-100/50 flex flex-col items-center text-center shadow-sm">
            <div className="w-[72px] h-[72px] bg-[#E3E0FD] rounded-full flex items-center justify-center text-[#7A59D3] mb-8">
              {/* Isometric Cube Icon */}
              <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-14L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 className="text-[22px] font-bold text-[#111111] mb-6">UI Design</h3>
            <ul className="space-y-4 text-[15px] font-medium text-gray-700 w-full">
              <li>Web Desig</li>
              <li>Mobile App Design</li>
              <li className="flex items-center justify-center gap-1.5 pl-5">
                {/* Small specific UX badge icon from image */}
                {/* <span className="text-[9px] font-extrabold border-2 border-gray-800 rounded-full px-0.5 py-0 scale-90 tracking-tighter shrink-0">UX</span> */}
                <span>Product Design</span>
              </li>
              <li>Prototyping</li>
              <li>Design Systems</li>
              <li>Responsive Design</li>
            </ul>
          </div>

          {/* Card 3: Tools */}
          <div className="bg-[#FAF9FD] rounded-3xl p-10 border border-gray-100/50 flex flex-col items-center text-center shadow-sm">
            <div className="w-[72px] h-[72px] bg-[#E3E0FD] rounded-full flex items-center justify-center text-[#7A59D3] mb-8">
              {/* Crossed Tools Icon */}
              <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-[22px] font-bold text-[#111111] mb-6">Tools</h3>
            <ul className="space-y-4 text-[15px] font-medium text-gray-700">
              <li>Figma</li>
              <li>Adobe XD</li>
              <li>Photoshop</li>
              <li>Framer</li>
              <li>Adobe After Effects</li>
              <li>Illustrator</li>
              <li>Claude AI</li>
            </ul>
          </div>

        </div>
      </section>

    </div>
  );
}