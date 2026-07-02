import React from "react";

// Import your image assets here
import figmaIcon from "../assets/figma.png";
import photoshopIcon from "../assets/photoshop.png";
import framerIcon from "../assets/framer.png";
import illustratorIcon from "../assets/canva.png";
import afterEffectsIcon from "../assets/adobe-after.png";
import claudeIcon from "../assets/claude.png";
import adobeXdIcon from "../assets/adobe-xd.png";

export default function CoreTools() {
  const tools = [
    { name: "Figma", src: figmaIcon },
    { name: "Photoshop", src: photoshopIcon },
    { name: "Framer", src: framerIcon },
    { name: "Illustrator", src: illustratorIcon },
    { name: "After Effects", src: afterEffectsIcon },
    { name: "Claude AI", src: claudeIcon },
    { name: "Adobe XD", src: adobeXdIcon }
  ];

  return (
    <section className="w-full py-12 bg-white">
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-12">
          <span className="w-3.5 h-3.5 bg-[#7A59D3] rounded-full inline-block shrink-0"></span>
          <h2 className="text-[36px] md:text-[42px] font-bold tracking-tight text-[#2D3134]">
            Core Tools
          </h2>
        </div>
        
        {/* Flat Horizontal Array Grid */}
        <div className="flex flex-wrap items-center justify-center gap-15 md:gap-20 pl-2">
          {tools.map((tool, index) => (
            <div 
              key={index} 
              className="transition-transform duration-200 hover:scale-110 flex items-center justify-center w-20 h-20"
              title={tool.name}
            >
              <img 
                src={tool.src} 
                alt={`${tool.name} logo`} 
                className="w-full h-full object-contain rounded-xl"
                onError={(e) => {
                  // Fallback broken image handling to show a neat box if path is wrong
                  e.target.className = "w-full h-full bg-slate-100 rounded-xl flex items-center justify-center text-[10px] text-gray-400 font-bold border";
                }}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}