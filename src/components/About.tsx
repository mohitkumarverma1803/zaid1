import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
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

  return (
    <motion.section ref={ref} id="about" style={{ opacity }} className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold font-tusker text-white mb-8">
            ABOUT ME
          </h2>
          <div className="w-20 h-1 bg-white mb-12"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl"
        >
        
          <p className="text-xl md:text-2xl text-gray-400 font-neue leading-relaxed">
            I'm Zaid Shaikh, a Full Stack Developer focused on building scalable, production-grade systems across frontend and backend. I design and develop reliable software with a strong foundation in Data Structures, Algorithms, and efficient problem solving, and I adapt quickly to different technologies and frameworks based on the problem space.
          </p>
          <p className="text-xl md:text-2xl font-neue text-gray-300 leading-relaxed mt-6">
            I'm passionate about creating smooth, interactive user experiences and working on agile, high-impact projects.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;
