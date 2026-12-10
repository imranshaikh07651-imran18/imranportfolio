import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsAndGithub from "./components/StatsAndGithub";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import ExperienceEducation from "./components/ExperienceEducation";
import Testimonials from "./components/Testimonials";
import ProjectModal from "./components/ProjectModal";
import ResumeModal from "./components/ResumeModal";
import Contact from "./components/Contact";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import RevealOnScroll from "./components/RevealOnScroll";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100">
      <Navbar />
      <main>
        <Hero onPreviewResume={() => setResumePreviewOpen(true)} />
        <RevealOnScroll>
          <StatsAndGithub />
        </RevealOnScroll>
        <RevealOnScroll>
          <About />
        </RevealOnScroll>
        <RevealOnScroll>
          <Skills />
        </RevealOnScroll>
        <RevealOnScroll>
          <Projects onSelectProject={(project) => setSelectedProject(project)} />
        </RevealOnScroll>
        <RevealOnScroll>
          <ExperienceEducation />
        </RevealOnScroll>
        <RevealOnScroll>
          <Testimonials />
        </RevealOnScroll>
        <RevealOnScroll>
          <Contact />
        </RevealOnScroll>
      </main>
      <FloatingWhatsApp />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal
        isOpen={resumePreviewOpen}
        onClose={() => setResumePreviewOpen(false)}
      />
    </div>
  );
}