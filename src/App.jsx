import React from 'react';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VideoSection from './components/VideoSection';
import Articles from './components/Articles';
import Portfolio from './components/Portfolio';

function App() {
  return (
    <div className="relative min-h-screen text-sci-fi-text overflow-hidden selection:bg-sci-fi-accent/30 selection:text-sci-fi-accent">
      <ParticleBackground />
      <Navbar />
      
      <main>
        <Hero />
        <VideoSection />
        <Articles />
        <Portfolio />
      </main>

      <footer className="py-8 text-center text-sm text-gray-600 border-t border-gray-800 bg-black/50 backdrop-blur-sm">
        <p>&copy; {new Date().getFullYear()} V. All systems operational.</p>
      </footer>
    </div>
  );
}

export default App;
