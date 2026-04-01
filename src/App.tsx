// import Navbar from './components/Navbar';
// import Hero from './components/Hero';
// import About from './components/About';
// import Skills from './components/Skills';
// import Experience from './components/Experience';
// import Projects from './components/Projects';
// import Education from './components/Education';
// import Contact from './components/Contact';

// function App() {
//   return (
//     <div className="bg-black text-white">
//       <Navbar />
//       <main>
//         <Hero />
//         <About />
//         <Skills />
//         <Experience />
//         <Projects />
//         <Education />
//         <Contact />
//       </main>
//     </div>
//   );
// }

// export default App;

import { motion, useScroll, useTransform } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";

function App() {
  const { scrollYProgress } = useScroll();

  // Map scroll position to background darkening (0 → 0.6 opacity)
  const darkOverlayOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.6]);

  return (
    <div className="relative min-h-screen text-white overflow-x-hidden">
      {/* === Fixed Background (stays static when scrolling) === */}
      <div
        className="fixed inset-0 -z-20"
        style={{
          background: `
            radial-gradient(circle at 50% -50%, rgba(0, 140, 255, 0.25) 0%, transparent 60%),
            linear-gradient(to bottom, #000814 0%, #00040f 60%, #000000 100%)
          `,
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* === Subtle animated blue glow === */}
      <motion.div
        className="fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(circle at 50% -30%, rgba(0, 140, 255, 0.25) 0%, transparent 60%)",
          mixBlendMode: "screen",
        }}
        animate={{
          opacity: [0.4, 0.6, 0.4],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      />

      {/* === Scroll-based dark overlay === */}
      <motion.div
        className="fixed inset-0 -z-5 bg-black pointer-events-none"
        style={{ opacity: darkOverlayOpacity }}
      />

      {/* === Main Content === */}
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      {/* === Floating Resume Card === */}
<div
  className="
    fixed bottom-6 right-6 z-50
    w-[260px] md:w-[300px]
    flex items-center justify-between
    px-4 py-3
    rounded-2xl
    backdrop-blur-xl
    bg-white/5
    border border-white/10
    shadow-lg
  "
>
  {/* Left Section */}
  <div className="flex flex-col leading-tight">
    <span className="text-xl font-migra font-semibold tracking-wide text-white">
      ZAID SHAIKH
    </span>
    <span className="font-semibold text-[10px] text-gray-300 tracking-widest">
      SOFTWARE DEVELOPER
    </span>
  </div>

  {/* Right Section - Resume Button */}
  <a
    href="https://drive.google.com/file/d/1ymyvnPTgOBzUmQQP87XZy-GnogunpbuE/view?usp=drive_link"
    target="_blank"
    rel="noopener noreferrer"
    className="
      text-white font-semibold text-sm
      hover:opacity-80 transition duration-200
    "
  >
    <h2 className="font-bold text-white mb-4">
            Resume
          </h2>
  </a>
</div>

    </div>
  );
}

export default App;


