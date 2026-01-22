import type { Element } from "@shared/schema";
import { motion } from "framer-motion";
import { Loader2, MousePointer2, Move, Palette } from "lucide-react";

interface ElementPreviewProps {
  element: Element;
}

export function ElementPreview({ element }: ElementPreviewProps) {
  // Renders a visual preview based on element type
  // In a real app, this might dynamically load components or iframe
  // For this portfolio, we'll create simulated previews
  
  const renderContent = () => {
    switch (element.type) {
      case "preloader":
        return (
          <div className="flex flex-col items-center justify-center h-full gap-4">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
              <motion.div 
                className="absolute inset-0 rounded-full border-4 border-t-primary border-r-transparent border-b-transparent border-l-transparent"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-4 bg-primary/20 rounded-full blur-md animate-pulse" />
            </div>
            <p className="text-sm text-white/50">Simulated Preloader</p>
          </div>
        );
        
      case "cursor":
        return (
          <div className="flex flex-col items-center justify-center h-full gap-4 relative overflow-hidden group">
             <motion.div
               className="w-8 h-8 rounded-full border border-primary absolute pointer-events-none z-10"
               animate={{ 
                 scale: [1, 1.5, 1],
                 opacity: [0.5, 1, 0.5]
               }}
               transition={{ duration: 2, repeat: Infinity }}
             />
             <div className="w-2 h-2 bg-primary rounded-full absolute pointer-events-none z-10" />
             <div className="w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
             <p className="text-sm text-white/50 mt-12">Interactive Cursor Effect</p>
          </div>
        );
        
      case "animation":
        return (
          <div className="flex items-center justify-center h-full">
            <motion.div
              className="w-24 h-24 bg-gradient-to-tr from-primary to-purple-400 rounded-2xl shadow-xl shadow-primary/20"
              animate={{ 
                rotate: [0, 90, 180, 270, 0],
                borderRadius: ["20%", "50%", "20%", "50%", "20%"],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        );
        
      case "palette":
        return (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-md">
            {[100, 300, 500, 700, 900].map((weight, i) => (
              <motion.div
                key={weight}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="aspect-square rounded-xl flex items-end p-2"
                style={{ backgroundColor: `hsl(263, 70%, ${90 - i * 15}%)` }}
              >
                <span className="text-[10px] font-mono opacity-50 mix-blend-difference text-white">
                  {90 - i * 15}%
                </span>
              </motion.div>
            ))}
          </div>
        );

      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-white/30">
            <Code2 className="w-12 h-12 mb-2" />
            <p>Code Snippet</p>
          </div>
        );
    }
  };

  return (
    <div className="w-full h-full min-h-[300px] flex items-center justify-center bg-black/20 rounded-xl border border-white/5 backdrop-blur-sm relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
      <div className="relative z-10 w-full h-full p-8 flex items-center justify-center">
        {renderContent()}
      </div>
    </div>
  );
}

import { Code2 } from "lucide-react";
