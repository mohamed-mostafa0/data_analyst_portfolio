import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Database, Layout, BarChart, Server, Cpu, Layers, PieChart, Coffee, Shield, Terminal, Zap } from 'lucide-react';

const skillCategories = {
  all: 'All Skills',
  frontend: 'Frontend & UI',
  data: 'Data & ML',
  tools: 'Tools & DBs'
};

const skills = [
  { name: 'React / Next.js', icon: <Layout className="text-blue-400" size={20} />, category: 'frontend', level: 90 },
  { name: 'JavaScript / TypeScript', icon: <Code className="text-yellow-400" size={20} />, category: 'frontend', level: 85 },
  { name: 'Tailwind CSS', icon: <Layers className="text-teal-400" size={20} />, category: 'frontend', level: 95 },
  { name: 'Python', icon: <Server className="text-blue-500" size={20} />, category: 'data', level: 80 },
  { name: 'Data Analysis', icon: <BarChart className="text-purple-400" size={20} />, category: 'data', level: 85 },
  { name: 'SQL', icon: <Database className="text-pink-400" size={20} />, category: 'tools', level: 88 },
  { name: 'Power BI', icon: <PieChart className="text-yellow-500" size={20} />, category: 'tools', level: 75 },
  { name: 'Machine Learning', icon: <Cpu className="text-green-400" size={20} />, category: 'data', level: 65 },
];

export default function About() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = activeCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory);

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#0a0a0f]">
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-blue-900/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-purple-900/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            My <span className="text-gradient">Universe</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "80px" }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"
          />
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(180px,auto)]">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 glass rounded-3xl p-8 border border-white/5 relative flex flex-col justify-between group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-3xl -z-10" />
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all duration-700" />
            
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
                <span className="text-xs font-mono uppercase tracking-widest text-blue-400">The Story</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Who I Am</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                I operate at the intersection of aesthetic Frontend Design and deep Data Science. 
                My development philosophy centers on creating interfaces that not only look spectacular 
                but are structurally optimized using statistical, real-world data patterns. 
                I bridge the gap between creative visual experiences and performance analytics.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5 text-center sm:text-left">
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold text-blue-400">300+</span>
                <span className="text-xs text-gray-500 uppercase tracking-wider font-mono">Components Crafted</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold text-purple-400">50GB+</span>
                <span className="text-xs text-gray-500 uppercase tracking-wider font-mono">Data Processed</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold text-emerald-400">100%</span>
                <span className="text-xs text-gray-500 uppercase tracking-wider font-mono">Pixel Perfect Accuracy</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass rounded-3xl p-8 border border-white/5 flex flex-col justify-between relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-3xl -z-10" />
            
            <div className="flex flex-col h-full justify-between">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-mono uppercase tracking-widest text-purple-400">Philosophy</span>
                <Terminal size={18} className="text-purple-400" />
              </div>
              
              <div className="space-y-4 font-mono text-sm">
                <div className="flex gap-2">
                  <span className="text-blue-400">const</span>
                  <span className="text-white">mindset</span>
                  <span className="text-purple-400">=</span>
                  <span className="text-gray-400">{"{"}</span>
                </div>
                <div className="pl-4 space-y-1">
                  <div><span className="text-teal-400">design:</span> <span className="text-yellow-200">"Editorial"</span>,</div>
                  <div><span className="text-teal-400">logic:</span> <span className="text-yellow-200">"Data-Driven"</span>,</div>
                  <div><span className="text-teal-400">speed:</span> <span className="text-yellow-200">"Instant"</span></div>
                </div>
                <div><span className="text-gray-400">{"}"}</span></div>
              </div>

              <div className="mt-8 flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-4">
                <Coffee size={20} className="text-yellow-500 animate-bounce" />
                <div>
                  <span className="block text-xs text-gray-500 font-mono">Currently sipping</span>
                  <span className="text-sm font-semibold text-white">Espresso & Code</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-3 glass rounded-3xl p-8 border border-white/5 relative"
          >
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block mb-1">Interactive Toolkit</span>
                <h3 className="text-2xl font-bold text-white">Skills & Competency</h3>
              </div>

              <div className="flex flex-wrap gap-2 bg-white/5 border border-white/10 p-1.5 rounded-2xl">
                {Object.entries(skillCategories).map(([key, name]) => (
                  <button
                    key={key}
                    onClick={() => setActiveCategory(key)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                      activeCategory === key 
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md' 
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>

            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill) => (
                  <motion.div
                    layout
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    whileHover={{ y: -4, scale: 1.02 }}
                    className="glass p-5 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all duration-300 flex flex-col justify-between group shadow-lg hover:shadow-blue-500/5"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-white/5 rounded-xl group-hover:bg-white/10 transition-colors">
                          {skill.icon}
                        </div>
                        <div>
                          <h4 className="font-semibold text-white text-sm">{skill.name}</h4>
                          <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500">{skillCategories[skill.category]}</span>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-blue-400">{skill.level}%</span>
                    </div>

                    <div className="w-full bg-white/5 rounded-full h-1 overflow-hidden">
                      <motion.div 
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-1 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
