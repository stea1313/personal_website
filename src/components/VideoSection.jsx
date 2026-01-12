import React from 'react';
import { motion } from 'framer-motion';
import Placeholder from './Placeholder';

const VideoSection = () => {
  return (
    <section id="video" className="py-20 px-4 bg-sci-fi-bg/50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
           <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <span className="w-8 h-1 bg-sci-fi-accent"></span>
            VISUAL TRANSMISSION
            <span className="w-8 h-1 bg-sci-fi-accent"></span>
          </h2>
          <p className="text-sci-fi-text/70">Featured personal introduction video.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative p-1 bg-gradient-to-r from-sci-fi-accent/20 to-sci-fi-secondary/20 rounded-lg"
        >
          <div className="bg-black/40 p-4 rounded-lg border border-sci-fi-accent/30">
            <Placeholder 
                label="intro-video.mp4" 
                width="w-full" 
                height="h-[400px] md:h-[500px]"
                className="rounded-md"
            />
          </div>
          
          {/* Decorative tech elements */}
          <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-sci-fi-accent"></div>
          <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-sci-fi-accent"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;
