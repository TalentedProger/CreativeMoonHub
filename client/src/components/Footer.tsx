import { Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full py-12 px-4 border-t border-white/5 mt-20 bg-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-bold font-display tracking-tighter text-white">Sokurov Tech</h3>
          <p className="text-white/40 mt-2 text-sm max-w-xs">
            Crafting digital experiences with precision, passion, and advanced technology.
          </p>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-white/10 hover:scale-110 transition-all text-white/60 hover:text-primary">
            <Github className="w-5 h-5" />
          </a>
          <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-white/10 hover:scale-110 transition-all text-white/60 hover:text-primary">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-white/10 hover:scale-110 transition-all text-white/60 hover:text-primary">
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-white/5 text-center text-xs text-white/30 font-mono">
        © {new Date().getFullYear()} Sokurov Tech. All rights reserved.
      </div>
    </footer>
  );
}
