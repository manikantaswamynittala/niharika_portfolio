import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import SkillsAndExperience from "./components/SkillsAndExperience"
import CoreTools from "./components/CoreTools";
import ProjectsAndProcess from "./components/ProjectsAndProcess";
import Footer from "./components/Footer";

function App() {
  return (
    <>
    <Navbar/>
    <Hero/>
    <About/>
    <SkillsAndExperience/>
    <CoreTools/>
    <ProjectsAndProcess/>
    <Footer/>
    </>
  );
}

export default App;
