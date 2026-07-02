import React from "react";
import profile from "../assets/profile.png";
import resume from "../assets/Resume.pdf"

export default function Hero() {
  return (
    <section id="home" className="w-full h-[560px] bg-white text-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 md:px-16 py-12 md:py-20 grid md:grid-cols-12 gap-8 items-center">
        
        {/* Left Content Column */}
        <div className="md:col-span-7 space-y-3 h-[500px]">
          <span className="text-sm font-bold tracking-widest text-gray-500 uppercase block">
            UI/UX DESIGNER
          </span>
          
          <h1 className="text-[44px] md:text-[56px] font-bold plus jakarta sans text-[#2D3134] leading-[1.15]">
            Designing Intuitive <br />
            Digital Experiences <br />
            That <span className="text-[#7A59D3]">Users Love</span>
          </h1>
          
          <p className="text-base md:text-lg text-gray-600 max-w-xl font-normal leading-relaxed">
            Hi, I'm Niharika a UI/UX Designer who crafts  <br/> meaningful digital experience for web and mobile <br/> applications.
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <a 
              href="#contact" 
              className="px-8 py-3.5 font-semibold text-white bg-[#7A59D3] rounded-xl hover:bg-[#524a82] transition-colors flex items-center justify-center text-sm min-w-[140px]"
            >
              Contact Me
            </a>
            <a
  href={resume}
  download="Niharika_Resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="px-6 py-3.5 font-semibold text-gray-700 bg-white border border-[#7A59D3] rounded-xl hover:bg-slate-50 transition-colors flex items-center gap-2 text-sm"
>
  <svg
    className="w-4 h-4 text-gray-700"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
    />
  </svg>
  Download Resume
</a>
            {/* <a href="../assets/resume.pdf" >
             <button 
              className="px-6 py-3.5 font-semibold text-gray-700 bg-white border border-[#7A59D3] rounded-xl hover:bg-slate-50 transition-colors flex items-center gap-2 text-sm"
            >
              <svg 
                className="w-4 h-4 text-gray-700" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download Resume
            </button>
            </a> */}
          </div>

          {/* Social Links */}
          <div className="space-y-3 pt-6 text-xs text-gray-500">
            <a 
              href="https://www.linkedin.com/in/niharika-lingam-95367939a" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-2 hover:text-[#7A59D3] transition-colors"
            >
              <span className="w-5 h-5 flex items-center justify-center bg-[#0077B5] text-white rounded-[3px] text-[10px] font-bold">
                in
              </span>
              https://www.linkedin.com/in/niharika-lingam-95367939a
            </a>
            <a 
              href="https://www.behance.net/niharikalingam" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-2 hover:text-[#7a59d3] transition-colors"
            >
              <span className="w-5 h-5 flex items-center justify-center bg-black text-white rounded-[3px] text-[10px] font-bold">
                Bē
              </span>
              https://www.behance.net/niharikalingam
            </a>
          </div>
        </div>

        {/* Right Image Column with Custom Accents */}
       {/* Right Image Column with Custom Accents */}
        <div className="md:col-span-5 relative flex justify-center items-end h-[260px] min-h-[420px] md:min-h-[480px] pt-8 md:pt-0">
          
          {/* Main Large Background Purple Circle (Behind head) */}
          <div className="absolute w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] md:w-[360px] md:h-[360px] bg-[#E3E0FD] rounded-full -top-14 left-1/2 -translate-x-1/2 z-0"></div>
          
          {/* Small Background Purple Circle (Bottom Right)[cite: 1] */}
          <div className="absolute w-[110px] h-[110px] sm:w-[110px] sm:h-[110px] bg-[#E8E6F4] rounded-full bottom-24 -right-24 sm:right-4 md:-right-8 z-0"></div>

          {/* Profile Image Container */}
          <div className="relative w-full max-w-[320px] md:max-w-[380px] h-full h-[480px] z-10 flex items-end">
            <img 
              src={profile} 
              alt="Niharika UI/UX Designer" 
              className="w-full object-contain mix-blend-multiply"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="hidden w-full aspect-[4/5] bg-slate-200/50 rounded-b-full flex-col items-center justify-center text-slate-400 text-sm">
              <span>[ Place profile image asset here ]</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}