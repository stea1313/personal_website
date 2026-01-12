import React from 'react';
import { motion } from 'framer-motion';
import Placeholder from './Placeholder';

const projects = [
  { id: 1, title: "Project Alpha", type: "Web App", image: "project-alpha.jpg" },
  { id: 2, title: "Neon Dashboard", type: "UI Design", image: "project-neon.jpg" },
  { id: 3, title: "Cyber Commerce", type: "E-commerce", image: "project-commerce.jpg" },
  { id: 4, title: "Data Viz Tool", type: "Analytics", image: "project-data.jpg" },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 px-4 bg-sci-fi-bg/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-right mb-12"
        >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 inline-block border-b-2 border-sci-fi-secondary pb-2">
                PROJECT ARCHIVE
            </h2>
            <p className="text-sci-fi-text/60">Deployed systems and prototypes.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              transition={{ delay: index * 0.1 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-sci-fi-accent/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative bg-black border border-gray-800 rounded-xl overflow-hidden">
                <Placeholder 
                    label={project.image} 
                    height="h-64"
                    className="w-full" 
                />
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-sci-fi-accent text-xs font-mono uppercase tracking-widest">{project.type}</span>
                  <h3 className="text-2xl font-bold text-white mt-1">{project.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
