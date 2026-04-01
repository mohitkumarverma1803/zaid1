import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { useRef } from 'react';

const Hero = () => {
  const text = "OPEN TO WORK";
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
    <motion.section ref={ref} id="home" style={{ opacity }} className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="relative inline-block">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-28 h-28"
            >
              <svg className="w-full h-full" viewBox="0 0 120 120">
                <defs>
                  <path
                    id="circlePath"
                    d="M 60, 60 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                  />
                </defs>
                <text className="text-[10px] fill-white font-medium tracking-wider">
                  <textPath href="#circlePath" startOffset="0%">
                    {text} • {text} •
                  </textPath>
                  <animateTransform
                    attributeName="transform"
                    attributeType="XML"
                    type="rotate"
                    from="0 60 60"
                    to="360 60 60"
                    dur="10s"
                    repeatCount="indefinite"
                  />
                </text>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              </div>
            </motion.div>
          </div>

          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="glass-text text-white/80 text-2xl md:text-3xl font-bold font-tusker"
          >
            Hola, Amigos
          </motion.h2>

          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight"
          >
            ZAID SHAIKH
          </motion.h1>

          <motion.h3
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="glass-text text-7xl md:text-7xl lg:text-8xl font-bold font-tusker text-white/80"
          >
            FULL STACK APP DEVELOPER
          </motion.h3>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex items-center gap-2 text-gray-400"
          >
            
            <MapPin size={26} color="#000000" fill="#d60000" strokeWidth={1.5}
/>


            <span className="font-neue">Based in Mumbai, India</span>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;
