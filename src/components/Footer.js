import React from "react";
// Replace this with the actual path to your profile picture asset
import profileImg from "../assets/profile111.jpeg"; 

export default function Footer() {
  return (
    <section id="contact">
    <footer className="w-full bg-[#272199] relative overflow-hidden py-16 md:py-20 px-8 md:px-16 text-white min-h-[420px] flex items-center">
      
      {/* ------------------------------------------------------------------------- */}
      {/* BACKGROUND DECORATIONS (Matching image_5f9c3d.jpg)                       */}
      {/* ------------------------------------------------------------------------- */}
      {/* Top Right Curved Abstract Wave Overlays */}
      <div className="absolute top-0 right-0 w-[45%] h-[75%] bg-[#4F36DC]/40 rounded-bl-[100%] pointer-events-none z-0"></div>
      <div className="absolute top-0 right-0 w-[35%] h-[55%] bg-[#6D53F7]/30 rounded-bl-[100%] pointer-events-none z-0"></div>
      
      {/* Bottom Center-Left Curved Wave Overlay */}
      <div className="absolute -bottom-12 left-[15%] w-[40%] h-[35%] bg-[#1E1980]/60 rounded-t-[100%] filter blur-xl pointer-events-none z-0"></div>

      {/* Grid Dot Matrix Accent Pattern - Top Right */}
      <div className="absolute top-10 right-12 grid grid-cols-5 gap-2 opacity-40 pointer-events-none z-0">
        {[...Array(15)].map((_, i) => (
          <span key={i} className="w-1.5 h-1.5 bg-white rounded-full"></span>
        ))}
      </div>

      {/* Floating Gradient Play Button Token Accent - Bottom Right */}
      <div className="absolute bottom-8 right-12 opacity-80 pointer-events-none z-0 animate-pulse">
        <svg className="w-10 h-10 drop-shadow-md" viewBox="0 0 44 44" fill="none">
          <path 
            d="M34.5 18.4L14.8 5.7c-2.4-1.5-5.5.3-5.5 3.1v25.4c0 2.8 3.1 4.6 5.5 3.1l19.7-12.7c2-1.3 2-4.2 0-5.5z" 
            fill="url(#gradient_accent)" 
          />
          <defs>
            <linearGradient id="gradient_accent" x1="9.3" y1="5.5" x2="36.5" y2="34.5" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FF7A50" />
              <stop offset="1" stopColor="#FF5C93" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* ------------------------------------------------------------------------- */}
      {/* MAIN CONTAINER CONTENT                                                   */}
      {/* ------------------------------------------------------------------------- */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Side Copy Layout Columns */}
        <div className="lg:col-span-7 space-y-12">
          
          {/* Tagline Heading Block statement */}
          <div className="space-y-4">
            <h2 className="text-[32px] sm:text-[40px] md:text-[46px] font-bold font-sans tracking-tight leading-[1.2] max-w-2xl">
              Transforming ideas into intuitive and impactful{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF9875] to-[#FF758F] block sm:inline">
                digital experiences.
              </span>
            </h2>
            {/* Elegant underlining subtle glow bar pattern */}
            <div className="w-56 h-[3px] bg-gradient-to-r from-[#FF8469] via-[#855BFF] to-transparent rounded-full opacity-60"></div>
          </div>

          {/* Handdrawn Script Aesthetic Sign-off Message */}
          {/* <p className="text-[34px] sm:text-[42px] font-normal tracking-wide text-gray-100/90 font-serif italic select-none">
            Thank You!
          </p> */}
          <div className="space-y-4">
  <p className="text-[34px] sm:text-[42px] font-normal tracking-wide text-gray-100/90 font-serif italic select-none">
    Thank You!
  </p>

  <div className="space-y-2">
    <p className="text-lg font-semibold text-white">
      Niharika Lingam
    </p>

    <p className="text-white/80 text-base">
      Feel free to reach out for collaborations, freelance projects, or just to say hello.
    </p>

    <a
      href="mailto:yourname@example.com"
      className="inline-flex items-center gap-2 text-[#FF9875] hover:text-white transition-colors font-medium"
    >
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>

      niharikalingam383@gmail.com
    </a>
     {/* Phone */}
    <a
      href="tel:+919876543210"
      className="flex items-center gap-3 text-white/90 hover:text-[#FF9875] transition-colors"
    >
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 5a2 2 0 012-2h3.28a2 2 0 011.94 1.515l.6 2.4a2 2 0 01-.54 1.94L9.1 10.04a16 16 0 006.86 6.86l1.185-1.185a2 2 0 011.94-.54l2.4.6A2 2 0 0121 18.72V22a2 2 0 01-2 2h-1C9.716 24 0 14.284 0 2V1a2 2 0 012-2h1z"
        />
      </svg>
      +91 8096803696
    </a>
  </div>
</div>
        </div>

        {/* Right Side Avatar Frame Presentation Section */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
          
          {/* Circular Frame Outer Border Ring Layout */}
          <div className="w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] md:w-[350px] md:h-[350px] rounded-full border-2 border-white/20 p-4 flex items-center justify-center relative bg-[#272199]/40 backdrop-blur-sm shadow-xl">
            
            {/* Inner Floating Halo Arc Contour */}
            <div className="absolute inset-2 rounded-full border border-white/10 pointer-events-none"></div>

            {/* Main Profile Avatar Headshot Image Clip */}
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-2xl bg-slate-100 flex items-center justify-center">
              <img 
                src={profileImg} 
                alt="Professional Portfolio Headshot" 
                className="w-full h-full object-cover object-center"
                onError={(e) => {
                  e.target.className = "hidden";
                  e.target.parentElement.innerHTML = `<span class="text-xs text-gray-400 font-sans">Avatar Image</span>`;
                }}
              />
            </div>

          </div>
        </div>

      </div>
    </footer>
    </section>
  );
}