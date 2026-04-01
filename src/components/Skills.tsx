import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useRef } from 'react';

const Skills = () => {
  const skills = [
    'Python',
    'Kotlin',
    'Flutter Framework',
    'PostgreSQL',
    'FastAPI',
    'Linux',
    'Data Structures & Algorithms',
    'DBMS',
    'Android Lifecycle',
    'RESTful API',
    'Secure Authentication',
    'UI/UX Design',
    'Agile Development',
    'Version Control',
  ];

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.section ref={ref} id="skills" style={{ opacity }} className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold font-tusker text-white mb-8">
            SKILLS
          </h2>
          <div className="w-20 h-1 bg-white mb-12"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          className="flex flex-wrap gap-6 md:gap-8 justify-start items-center"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="relative cursor-default"
            >
              <motion.p
                animate={{
                  scale: hoveredIndex === index ? 1.5 : 1,
                  fontWeight: hoveredIndex === index ? 700 : 400,
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className={`text-xl md:text-2xl font-neue transition-colors ${
                  hoveredIndex === index ? 'text-white' : 'text-gray-500'
                }`}
              >
                {skill}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Skills;