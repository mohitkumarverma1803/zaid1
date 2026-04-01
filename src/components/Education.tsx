import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { useRef } from 'react';

const Education = () => {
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
    <motion.section ref={ref} id="education" style={{ opacity }} className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold font-tusker text-white mb-8">
            EDUCATION
          </h2>
          <div className="w-20 h-1 bg-white mb-12"></div>
        </motion.div>

        <motion.div
  initial={{ opacity: 0, x: 100 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: false, amount: 0.3 }}
  transition={{ duration: 0.8, delay: 0.2 }}
  className="relative border border-white p-8 transition-all duration-300 block shadow-[0_0_20px_3px_rgba(255,255,255,0.8)]"
>
  <div className="flex items-start gap-6">
    <GraduationCap className="text-white mt-2" size={48} />
    <div>
      <h3 className="text-2xl md:text-3xl font-bold font-neue text-white mb-2">
        Bachelor of Technology
      </h3>
      <p className="text-xl text-gray-300 mb-3">
        Computer Science & Engineering
      </p>
      <p className="text-lg text-gray-400 mb-2">
        JIET College of Engineering
      </p>
      <p className="text-gray-500 font-neue">
        2022 - 2026
      </p>
    </div>
  </div>
</motion.div>


      </div>
    </motion.section>
  );
};

export default Education;
