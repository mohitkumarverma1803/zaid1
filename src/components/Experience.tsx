import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { useRef } from 'react';

const Experience = () => {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.5, 0.7, 1],
    [0.3, 0.6, 1, 0.6, 0.3]
  );

  const experiences = [
    {
  company: 'Sarva Suvidhaen Pvt. Ltd.',
  period: 'Aug 2025 – Present',
  responsibilities: [
    'Contributed to the development and enhancement of RailOps, the company’s primary operational platform.',
    'Built a fully compatible extension application that integrates seamlessly with RailOps, improving workflow efficiency and usability.',
    'Developed and deployed RailSathi — a mobile app for submitting and tracking railway passenger complaints — on the Google Play Store.',
    'Implemented key RailSathi features including complaint registration, category selection, status tracking, and real-time submission.',
    'Delivered reliable production-ready solutions, improving transparency, operational efficiency, and digital accessibility across the organization.',
  ],
  },
    {
      company: 'Blue Zone Systems Pvt. Ltd.',
      period: 'Feb 2025 – May 2025',
      responsibilities: [
        'Independently developed a real-time chat application using Flutter, FastAPI, and PostgreSQL.',
      'Built secure user authentication with JWT and OTP-based email verification.',
      'Developed RESTful APIs and implemented message persistence, room creation, and user management on the backend.',
      'Designed and implemented WebSocket-based communication for private and group messaging.',
      'Gained practical experience in backend development, API design, and database schema modeling.',
      ],
    },
    {
      company: 'Slotin Solutions',
      period: 'Nov 2024 – Dec 2024',
      responsibilities: [
        'Collaborated with a development team to build real-world Android applications for clients.',
      'Developed and deployed production-ready Android apps from scratch using Kotlin and XML.',
      'Integrated Firebase for authentication and real-time database management.',
      'Worked with Figma designs to implement responsive and user-friendlyUI.',
      'Enhanced skills in team collaboration, version control (Git, Bitbucket), and agile project management using Jira.',
      ],
    },
  ];

  return (
    <motion.section ref={ref} id="experience" style={{ opacity }} className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold font-tusker text-white mb-8">
            EXPERIENCE
          </h2>
          <div className="w-20 h-1 bg-white mb-12"></div>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? 100 : -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="border-l-2 border-white/30 pl-8 relative"
            >
              <div className="absolute -left-3 top-0 w-5 h-5 bg-white rounded-full"></div>

              <div className="flex items-start gap-4 mb-4">
                <Briefcase className="text-white mt-1" size={24} />
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white">
                    {exp.company}
                  </h3>
                  <p className="text-gray-400 font-neue mt-1">{exp.period}</p>
                </div>
              </div>

              <ul className="space-y-3 ml-10">
                {exp.responsibilities.map((resp, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    className="text-gray-300 text-lg flex items-start gap-3"
                  >
                    <span className="text-white mt-1">•</span>
                    <span>{resp}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Experience;
