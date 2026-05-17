import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Terminal, X, Code, Activity, PieChart, Layout } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Analytics Dashboard',
    description: 'A comprehensive dashboard for e-commerce platforms to track sales, user behavior, and revenue metrics in real-time.',
    fullDescription: 'This full-stack application provides e-commerce managers with deep insights into their store performance. Built with React for the frontend and Python/Pandas for data processing, it visualizes complex datasets into understandable charts and metrics. Key features include predictive sales forecasting using ML and real-time inventory tracking.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    icon: <PieChart size={24} className="text-blue-400" />,
    tags: ['React', 'Python', 'Tailwind', 'Recharts'],
    demoUrl: '#',
    githubUrl: '#',
    challenges: 'Handling large datasets on the client-side without performance degradation.',
    solutions: 'Implemented data pagination and server-side aggregation, combined with memoized React components.'
  },
  {
    id: 2,
    title: 'Customer Churn Predictor',
    description: 'Machine learning model integrated with a beautiful web interface to predict and prevent customer churn.',
    fullDescription: 'A tool designed for SaaS companies to identify customers at risk of churning. It uses a Random Forest classifier trained on historical user data. The React frontend allows customer success teams to input user metrics and receive a churn probability score along with suggested retention actions.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    icon: <Activity size={24} className="text-purple-400" />,
    tags: ['Next.js', 'Scikit-learn', 'Framer Motion', 'FastAPI'],
    demoUrl: '#',
    githubUrl: '#',
    challenges: 'Bridging the Python backend model with a seamless, instant-feeling React frontend.',
    solutions: 'Built a lightweight FastAPI microservice optimized for low-latency inference.'
  },
  {
    id: 3,
    title: 'Financial Portfolio Tracker',
    description: 'Personal finance application with interactive visualizations of asset allocation and historical performance.',
    fullDescription: 'An elegant portfolio tracker that aggregates data from multiple financial APIs. It features beautiful dark-mode UI with smooth D3.js powered charts. Users can simulate different investment strategies and view historical backtesting results.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=800',
    icon: <Layout size={24} className="text-emerald-400" />,
    tags: ['React', 'D3.js', 'Firebase', 'Tailwind'],
    demoUrl: '#',
    githubUrl: '#',
    challenges: 'Creating complex, interactive custom charts that are fully responsive.',
    solutions: 'Developed custom D3.js wrappers within React hooks to ensure synchronization between React state and D3 DOM manipulations.'
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  React.useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject]);

  return (
    <section id="projects" className="py-24 relative bg-[#050508]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            Featured <span className="text-gradient">Projects</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "80px" }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="glass rounded-2xl overflow-hidden border border-white/10 group cursor-pointer flex flex-col h-full"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] to-transparent z-10 opacity-80" />
                <div className="absolute bottom-4 left-4 z-20 bg-white/10 backdrop-blur-md p-2 rounded-lg border border-white/10">
                  {project.icon}
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4 flex-1">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.slice(0,3).map(tag => (
                    <span key={tag} className="text-xs px-2 py-1 rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20">
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="text-xs px-2 py-1 rounded-md bg-white/5 text-gray-400">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-[#0f111a] border border-white/10 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-white/10 rounded-full text-white backdrop-blur-md transition-colors"
              >
                <X size={20} />
              </button>

              <div className="relative h-64 sm:h-80 w-full overflow-hidden">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f111a] via-[#0f111a]/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-3xl font-bold text-white mb-2">{selectedProject.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map(tag => (
                      <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="md:col-span-2 space-y-6">
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                        <Code size={18} className="text-blue-400" /> Overview
                      </h4>
                      <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                        {selectedProject.fullDescription}
                      </p>
                    </div>
                    
                    <div className="bg-white/5 rounded-xl p-5 border border-white/5">
                      <h4 className="text-base font-semibold text-white mb-2">Challenges</h4>
                      <p className="text-gray-400 text-sm mb-4">{selectedProject.challenges}</p>
                      
                      <h4 className="text-base font-semibold text-white mb-2">Solutions</h4>
                      <p className="text-gray-400 text-sm">{selectedProject.solutions}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Project Links</h4>
                      <div className="flex flex-col gap-3">
                        <a href={selectedProject.demoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors text-sm font-medium">
                          <ExternalLink size={16} /> Live Demo
                        </a>
                        <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors text-sm font-medium border border-white/10">
                          <Terminal size={16} /> Source Code
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
