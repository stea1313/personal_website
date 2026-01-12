import React from 'react';

const Placeholder = ({ label, width = 'w-full', height = 'h-64', className = '' }) => {
  return (
    <div className={`relative flex items-center justify-center border-2 border-dashed border-sci-fi-accent/30 bg-sci-fi-bg/50 backdrop-blur-sm ${width} ${height} ${className} overflow-hidden group hover:border-sci-fi-accent/80 transition-all duration-300`}>
      <div className="absolute inset-0 bg-gradient-to-br from-sci-fi-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      {/* Corner markers for sci-fi feel */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-sci-fi-accent"></div>
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-sci-fi-accent"></div>
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-sci-fi-accent"></div>
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-sci-fi-accent"></div>

      <div className="text-center z-10 p-4">
        <p className="text-sci-fi-text font-mono text-sm mb-2">IMAGE PLACEHOLDER</p>
        <p className="text-sci-fi-accent font-bold text-lg break-all">{label}</p>
        <p className="text-xs text-gray-500 mt-2">Replace with actual image file</p>
      </div>
    </div>
  );
};

export default Placeholder;
