import React from 'react';
import { motion } from 'framer-motion';
import Placeholder from './Placeholder';

const articles = [
  { id: 1, title: "The Future of Web Interfaces", date: "2023-10-24", image: "article-tech-ui.jpg" },
  { id: 2, title: "Neural Networks in Design", date: "2023-11-15", image: "article-ai-design.jpg" },
  { id: 3, title: "Cybersecurity Essentials", date: "2023-12-01", image: "article-security.jpg" },
];

const Articles = () => {
  return (
    <section id="articles" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
        >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 border-l-4 border-sci-fi-accent pl-4">
                DATA LOGS
            </h2>
            <p className="text-sci-fi-text/60 pl-5">Recent thoughts and analysis.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-sci-fi-bg/30 border border-white/10 hover:border-sci-fi-accent/50 transition-colors duration-300 rounded-lg overflow-hidden"
            >
              <div className="overflow-hidden">
                <Placeholder 
                    label={article.image} 
                    height="h-48"
                    className="w-full" 
                />
              </div>
              <div className="p-6">
                <div className="text-sci-fi-accent/80 text-xs font-mono mb-2">{article.date}</div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-sci-fi-accent transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-400 text-sm line-clamp-3">
                  A deep dive into the subject matter involving technology and future trends...
                </p>
                <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
                    <span className="text-xs text-sci-fi-text uppercase tracking-wider">Read Protocol</span>
                    <span className="text-sci-fi-accent">→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Articles;
