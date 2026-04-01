// import { motion, useScroll, useTransform } from 'framer-motion';
// import { Code2, ExternalLink } from 'lucide-react';
// import { useRef } from 'react';

// const Projects = () => {
//   const ref = useRef<HTMLElement>(null);

//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ["start end", "end start"]
//   });

//   const opacity = useTransform(
//     scrollYProgress,
//     [0, 0.3, 0.5, 0.7, 1],
//     [0.3, 0.6, 1, 0.6, 0.3]
//   );

//   const projects = [
//     {
//       title: 'Real-Time Chat App',
//       description:
//         'Full-stack chat application built with Flutter, FastAPI, and PostgreSQL. Features include JWT authentication, OTP verification, and WebSocket-based private and group messaging.',
//       technologies: ['Flutter', 'FastAPI', 'PostgreSQL', 'WebSocket', 'JWT'],
//       link: 'https://github.com/Zaiddd96/ChatApp-Frontend',
//     },
//     {
//       title: 'Anime Realm',
//       description:
//         'Android application for anime enthusiasts with a comprehensive library of anime titles, rich visuals, and smooth navigation experience.',
//       technologies: ['Kotlin', 'Android', 'XML', 'Firebase'],
//       link: 'https://github.com/Zaiddd96/AnimeRealm-TheAnimeDataBase-App',
//     },
//   ];

//   return (
//     <motion.section
//       ref={ref}
//       id="projects"
//       style={{ opacity }}
//       className="min-h-screen flex items-center justify-center px-6 py-20"
//     >
//       <div className="max-w-6xl w-full">
//         <motion.div
//           initial={{ opacity: 0, x: 100 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: false, amount: 0.3 }}
//           transition={{ duration: 0.8 }}
//         >
//           <h2 className="text-4xl md:text-6xl font-bold font-tusker text-white mb-8">
//             PROJECTS
//           </h2>
//           <div className="w-20 h-1 bg-white mb-12"></div>
//         </motion.div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {projects.map((project, index) => (
//             <motion.a
//   key={index}
//   href={project.link}
//   target="_blank"
//   rel="noopener noreferrer"
//   initial={{ opacity: 0, y: 50 }}
//   whileInView={{ opacity: 1, y: 0 }}
//   viewport={{ once: false, amount: 0.3 }}
//   transition={{ duration: 0.8, delay: index * 0.2 }}
//   className="relative border border-white/20 p-8 rounded-xl transition-all duration-300 group cursor-pointer block hover:border-white hover:shadow-[0_0_20px_3px_rgba(255,255,255,0.8)]"
// >
//   <div className="flex items-start justify-between mb-4">
//     <Code2 className="text-white" size={32} />
//     <ExternalLink className="text-gray-400 group-hover:text-white transition-colors" size={24} />
//   </div>

//   <h3 className="text-2xl font-bold text-white mb-4">
//     {project.title}
//   </h3>

//   <p className="text-gray-300 mb-6 leading-relaxed">
//     {project.description}
//   </p>

//   <div className="flex flex-wrap gap-2">
//     {project.technologies.map((tech, i) => (
//       <span
//         key={i}
//         className="text-sm px-3 py-1 border font-neue border-white/30 text-white"
//       >
//         {tech}
//       </span>
//     ))}
//   </div>
// </motion.a>
//           ))}
//         </div>
//       </div>
//     </motion.section>
//   );
// };

// export default Projects;
// src/components/Projects.tsx
import s1 from "../assets/images/s1.jpg";
import s2 from "../assets/images/s2.jpg";
import s3 from "../assets/images/s3.jpg";
import s4 from "../assets/images/s4.png";
import s5 from "../assets/images/s5.png";

import rs1 from "../assets/images/rs1.png";
import rs2 from "../assets/images/rs2.png";
import rs3 from "../assets/images/rs3.png";
import rs4 from "../assets/images/rs4.png";
import rs5 from "../assets/images/rs5.png";

import { motion, useScroll, useTransform } from "framer-motion";
import { Code2, ExternalLink } from "lucide-react";
import { useEffect, useRef } from "react";

/**
 * ONE-STOP SOLUTION:
 * - Keeps screenshot natural heights (no cropping)
 * - Constrains by MAX_HEIGHT to keep layout stable
 * - Infinite horizontal marquee that pauses on hover / focus
 *
 * If you want a different visual height, change MAX_HEIGHT below.
 */
const MAX_HEIGHT = 560; // px — change this to taste (or set to 9999 to effectively remove cap)

const Projects = () => {
  const ref = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.5, 0.7, 1],
    [0.3, 0.6, 1, 0.6, 0.3]
  );

  const projects = [
    {
      title: "Real-Time Chat App",
      description:
        "Full-stack chat application built with Flutter, FastAPI, and PostgreSQL. Features include JWT authentication, OTP verification, and WebSocket-based private & group messaging.",
      technologies: ["Flutter", "FastAPI", "PostgreSQL", "WebSocket", "JWT"],
      link: "https://github.com/Zaiddd96/ChatApp-Frontend",
      screenshots: [s1, s2, s3, s4, s5],
    },
    {
      title: "RailSathi",
      description:
        "RailSathi is a smart and user-friendly mobile application designed to simplify the process of submitting and tracking passenger complaints in Railways. It enables passengers to register complaints related to cleanliness, coach maintenance, and on-board services directly from their smartphones — ensuring transparency and faster resolutions",
      technologies: ["Flutter", "Android", "FastApi", "Firebase"],
      link: "https://play.google.com/store/apps/details?id=com.suvidhaen.railsathi",
      screenshots: [rs1, rs2, rs3, rs4, rs5]
    },
  ];

  // Inject CSS once. Uses !important to override Tailwind/inline classes that might crop images.
  useEffect(() => {
    if (document.getElementById("projects-marquee-styles")) return;

    const style = document.createElement("style");
    style.id = "projects-marquee-styles";
    style.innerHTML = `
      /* marquee base */
      .rs-marquee { overflow: hidden; width: 100%; }
      .rs-track { display:flex; gap:16px; align-items:center; }

      /* slide container - no fixed height/width so image natural height shows */
      .rs-slide {
        flex: 0 0 auto !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        overflow: visible !important; /* allow full image */
        padding: 6px !important;
        background: transparent !important;
        border-radius: 12px !important;
        margin: 0 !important;
        border: none !important;
      }

      /* image keeps its natural height; limited by MAX_HEIGHT */
      .rs-slide img {
        height: auto !important;
        width: auto !important;
        max-height: ${MAX_HEIGHT}px !important;
        object-fit: contain !important;
        object-position: center center !important;
        display: block !important;
        max-width: 100% !important;
      }

      /* marquee animation (duplicate-track technique) */
      @keyframes rs-scroll {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .rs-mover {
        display:flex;
        width: max-content;
        animation: rs-scroll 20s linear infinite;
        will-change: transform;
      }
      .rs-mover:focus { outline: none; }
      .rs-marquee:hover .rs-mover,
      .rs-marquee:focus-within .rs-mover { animation-play-state: paused; }
      @media (prefers-reduced-motion: reduce) {
        .rs-mover { animation: none; }
      }
    `;
    document.head.appendChild(style);
    return () => {
      // cleanup if component unmounts (optional)
      const el = document.getElementById("projects-marquee-styles");
      if (el) el.remove();
    };
  }, []);

  return (
    <motion.section
      ref={ref}
      id="projects"
      style={{ opacity }}
      className="min-h-screen flex items-start justify-center px-6 py-20"
    >
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold font-tusker text-white mb-4">
            PROJECTS
          </h2>
          <div className="w-20 h-1 bg-white/60 mb-12"></div>
        </motion.div>

        <div className="flex flex-col gap-8">
          {projects.map((project, index) => (
            <motion.a
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              className="relative border border-white/20 p-8 rounded-xl transition-all duration-300 group cursor-pointer block hover:border-white hover:shadow-[0_0_20px_3px_rgba(255,255,255,0.06)]"
            >
              <div className="flex items-start justify-between mb-4">
                <Code2 className="text-white" size={28} />
                <ExternalLink className="text-gray-400 group-hover:text-white transition-colors" size={20} />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>

              <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies?.map((tech, i) => (
                  <span
                    key={i}
                    className="text-sm px-3 py-1 border font-neue border-white/30 text-white bg-transparent rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.screenshots && project.screenshots.length > 0 && (
                <div className="mt-2">
                  <div className="text-sm text-gray-300 mb-3">Screenshots — {project.title}</div>

                  <div
                    className="rs-marquee"
                    role="region"
                    aria-label={`${project.title} screenshots carousel`}
                    tabIndex={0}
                  >
                    <div className="rs-mover" aria-hidden="false">
                      <div className="rs-track" aria-hidden="false">
                        {project.screenshots.map((src, i) => (
                          <div className="rs-slide" key={`first-${i}`}>
                            {/* IMPORTANT: NO Tailwind sizing classes here (no w-full / h-full / object-cover) */}
                            <img src={src} alt={`${project.title} screenshot ${i + 1}`} />
                          </div>
                        ))}
                      </div>

                      {/* duplicate track for smooth loop */}
                      <div className="rs-track" aria-hidden="true">
                        {project.screenshots.map((src, i) => (
                          <div className="rs-slide" key={`dup-${i}`}>
                            <img src={src} alt={`${project.title} screenshot duplicate ${i + 1}`} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.a>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Projects;
