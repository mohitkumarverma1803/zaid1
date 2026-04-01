import { motion, useScroll, useTransform } from 'framer-motion';
import { Mail, Phone, MapPin, Github } from 'lucide-react';
import { useRef } from 'react';

const Contact = () => {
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

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'shaikhzaidabdulrashid@gmail.com',
      href: 'mailto:shaikhzaidabdulrashid@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 8890196896',
      href: 'tel:+918890196896',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Mumbai, India',
      href: null,
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/Zaiddd96',
      href: 'https://github.com/Zaiddd96',
    },
  ];

  return (
    <motion.section
      ref={ref}
      id="contact"
      style={{ opacity }}
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-6xl w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold font-tusker text-white mb-8">
            GET IN TOUCH
          </h2>
          <div className="w-20 h-1 bg-white mb-12"></div>
        </motion.div>

        {/* Intro Text */}
        <motion.p
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl font-neue text-gray-300 mb-12 max-w-3xl"
        >
          I'm currently open to new opportunities and exciting projects. Feel free to reach out if you'd like to collaborate or just want to say hello!
        </motion.p>

        {/* Contact Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  {contactInfo.map((item, index) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
    >
      {item.href ? (
        <a
          href={item.href}
          target={item.href.startsWith('http') ? '_blank' : undefined}
          rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
          className="flex items-start gap-4 p-6 border border-white transition-all duration-300 block relative hover:shadow-[0_0_20px_3px_rgba(255,255,255,0.8)]"
        >
          <item.icon className="text-white mt-1 transition-transform group-hover:scale-110" size={24} />
          <div>
            <p className="text-gray-400 text-sm mb-1">{item.label}</p>
            <p className="text-white text-lg">{item.value}</p>
          </div>
        </a>
      ) : (
        <div className="flex items-start gap-4 p-6 border border-white transition-all duration-300 block relative hover:shadow-[0_0_20px_3px_rgba(255,255,255,0.8)]">
          <item.icon className="text-white mt-1" size={24} />
          <div>
            <p className="text-gray-400 text-sm mb-1">{item.label}</p>
            <p className="text-white text-lg">{item.value}</p>
          </div>
        </div>
      )}
    </motion.div>
  ))}
</div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-500">
            © 2025 Zaid Shaikh. All Rights Reserved.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Contact;
