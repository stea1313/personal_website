import React from 'react';
import { motion } from 'framer-motion';
import avatarImg from '../assets/avatar.jpg';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sci-fi-accent text-lg font-mono mb-2 tracking-widest">SYSTEM ONLINE</h2>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-sci-fi">
            Hello, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-sci-fi-accent to-sci-fi-secondary">V</span>
          </h1>
          <p className="text-sci-fi-text/80 text-lg mb-8 max-w-lg leading-relaxed border-l-2 border-sci-fi-accent pl-4">
            Exploring the digital frontier. Building futuristic web experiences with code and creativity.
            Welcome to my personal data terminal.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-transparent border border-sci-fi-accent text-sci-fi-accent font-bold rounded hover:bg-sci-fi-accent/10 transition-all duration-300 shadow-[0_0_15px_rgba(0,243,255,0.3)]"
          >
            INITIATE CONTACT
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative w-80 h-80 md:w-96 md:h-96">
            <div className="absolute inset-0 border-2 border-sci-fi-accent/30 rounded-full animate-pulse-slow"></div>
            <div className="absolute inset-4 border border-sci-fi-secondary/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-full border-2 border-sci-fi-accent/50">
                 <img 
                    src={avatarImg} 
                    alt="V Profile" 
                    className="w-full h-full object-cover"
                 />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
