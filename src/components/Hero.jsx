import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ArrowRight, ChevronDown, Terminal } from 'lucide-react';

const AnimatedBackground = () => {
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const particles = Array.from({ length: 50 }).map((_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    initialX: Math.random() * (windowSize.width || 1200),
    initialY: Math.random() * (windowSize.height || 800),
    duration: Math.random() * 20 + 15,
    delay: Math.random() * -20,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden z-0">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0d1020] to-[#0a0a0f]" />
      
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] left-1/2 w-[40rem] h-[40rem] bg-blue-600/20 rounded-full blur-[120px] -translate-x-1/2" 
      />
      <motion.div 
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 5 }}
        className="absolute bottom-[20%] left-1/2 w-[35rem] h-[35rem] bg-purple-600/20 rounded-full blur-[120px] -translate-x-1/2" 
      />
      
      {windowSize.width > 0 && particles.map(particle => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-blue-300"
          style={{
            width: particle.size,
            height: particle.size,
            x: particle.initialX,
            y: particle.initialY,
            boxShadow: `0 0 ${particle.size * 3}px rgba(96, 165, 250, 0.8)`
          }}
          animate={{
            y: [particle.initialY, particle.initialY - 300, particle.initialY],
            x: [particle.initialX, particle.initialX + (Math.random() * 150 - 75), particle.initialX],
            opacity: [0.1, 0.9, 0.1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "linear",
            delay: particle.delay,
          }}
        />
      ))}

      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
    </div>
  );
};

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20">
      <AnimatedBackground />

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10 w-full text-center">
        <motion.div 
          className="flex flex-col items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-blue-500/30 mb-8"
          >
            <Terminal size={16} className="text-blue-400" />
            <span className="text-sm font-medium text-blue-200">Available for new opportunities</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            <span className="block text-white mb-2">Hello, I'm</span>
            <span className="text-gradient inline-block min-h-[1.2em]">
              <TypeAnimation
                sequence={[
                  'Frontend Developer',
                  2000,
                  'Data Analyst',
                  2000,
                  'UI/UX Enthusiast',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Bridging the gap between beautiful user interfaces and data-driven insights. 
            I build scalable web applications and transform raw data into compelling visual stories.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
            <a href="#projects" className="group relative px-8 py-4 bg-white text-[#0a0a0f] rounded-lg font-bold w-full sm:w-auto overflow-hidden text-center">
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative flex items-center justify-center gap-2 group-hover:text-white transition-colors duration-300">
                View Projects
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            
            <a href="#contact" className="glow-effect px-8 py-4 rounded-lg font-bold w-full sm:w-auto text-white border border-white/20 hover:bg-white/5 transition-colors text-center glass">
              Contact Me
            </a>
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <span className="text-xs text-gray-500 tracking-widest uppercase">Scroll</span>
        <ChevronDown size={20} className="text-gray-500" />
      </motion.div>
    </section>
  );
}
