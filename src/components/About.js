import React from "react";

export default function About() {
  return (
    <section id="about" className="w-full bg-[#F6F5FB] text-[#2D3134] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        
        {/* Section Heading with Decorative Bullet Dot */}
        <div className="flex items-center gap-4 mb-8">
          <span className="w-3.5 h-3.5 bg-[#7A59D3] rounded-full inline-block shrink-0"></span>
          <h2 className="text-[36px] md:text-[42px] font-bold tracking-tight text-[#2D3134]">
            About Me
          </h2>
        </div>

        {/* Content Paragraphs */}
        <div className="max-w-4xl space-y-6 text-base md:text-[18px] text-gray-700 font-normal leading-relaxed tracking-normal">
          <p>
            Passionate UI/UX Designer with experience in designing responsive web and mobile applications. 
            Focused on creating intuitive, user-centered digital experiences.
          </p>
          <p>
            Skilled in user research, wireframing, prototyping, and high-fidelity UI design. Committed to 
            delivering visually appealing and functional interfaces.
          </p>
          <p>
            Experienced in designing dashboards, websites, and mobile applications across multiple domains. 
            Strong understanding of usability and accessibility
          </p>
        </div>

      </div>
    </section>
  );
}