import React from 'react'
import { Routes, Route, useLocation } from "react-router-dom";
import FloatingLines from './component/FloatingLines';
import Header from './component/header_section/Header';
import Hero from './component/hero_section/hero';
import Project from './component/project_section/project';
import Education from './component/education_section/education';
import Certification from './component/certifications_section/certfication';
import Skill from './component/skills_section/skill';
import About from './component/about_section/about';
import Footer from './component/footer_section/footer';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App = () => {
  return (
    <>

      <div style={{ position: 'fixed', inset: 0, zIndex: -1 }}>
        <FloatingLines
          enabledWaves={["top", "middle", "bottom"]}
          lineCount={5}
          lineDistance={5}
          bendRadius={5}
          bendStrength={-0.5}
          interactive={true}
          parallax={true}
        />
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={
            <>
              <div id="home">
                <Header />
                <Hero />
              </div>

              <div id="projects">
                <Project />
              </div>

              <div id="skills">
                <Skill />
              </div>

              <div id="about">
                <About />
              </div>

              <div id="education-section">
                <Certification />
              </div>

              <div id="contact">
                <Footer />
              </div>
            </>
          } />
          <Route path="/education" element={<Education />} />
        </Routes>
      </div>




{/* 
      <Project />
      <Skill />
      <About />
      <Certification />
      <Footer />
 */}




    </>
  )
}

export default App