import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { useProjects } from "@/hooks/use-projects";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Code2, Layers, Sparkles } from "lucide-react";

export default function Home() {
  const { data: projects, isLoading } = useProjects();
  const featuredProjects = projects?.slice(0, 3); // Take first 3 projects

  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary/30 selection:text-white">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-black to-black z-0 pointer-events-none" />
      <Navigation />

      <main className="relative z-10 pt-32 pb-20 px-4">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto flex flex-col items-center text-center mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8 border border-primary/20"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm font-medium text-white/80">Available for freelance</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 font-display"
          >
            Digital Craftsmanship
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-primary neon-text">
              Next Level
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/60 max-w-2xl mb-10 leading-relaxed font-light"
          >
            A curated collection of high-performance web interfaces, liquid animations, 
            and cutting-edge frontend experiments by Sokurov.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/projects">
              <Button size="lg" className="rounded-full h-12 px-8 bg-white text-black hover:bg-white/90 text-base font-semibold">
                View Projects
                <Layers className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/elements">
              <Button size="lg" variant="outline" className="rounded-full h-12 px-8 border-white/10 bg-white/5 hover:bg-white/10 text-white backdrop-blur-sm">
                Explore Library
                <Code2 className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </section>

        {/* Featured Projects */}
        <section className="max-w-7xl mx-auto mb-32">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-2">Selected Works</h2>
              <p className="text-white/50">Production ready applications and experiments</p>
            </div>
            <Link href="/projects">
              <Button variant="ghost" className="hidden md:flex text-white/60 hover:text-white">
                View All <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-[400px] rounded-2xl bg-white/5 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects?.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          )}
          
          <div className="mt-8 flex justify-center md:hidden">
            <Link href="/projects">
              <Button variant="outline" className="w-full border-white/10 text-white">
                View All Projects
              </Button>
            </Link>
          </div>
        </section>
        
        {/* Code Library Preview Section */}
        <section className="max-w-7xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden glass-panel border border-white/10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
            
            <div className="grid md:grid-cols-2 gap-12 p-8 md:p-16 relative z-10">
              <div className="flex flex-col justify-center">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-6 border border-primary/20">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">
                  Sokurov <span className="text-primary">Elements</span>
                </h2>
                <p className="text-white/60 text-lg mb-8 leading-relaxed">
                  A personal library of reusable UI components, animations, and visual effects. 
                  Preloaders, custom cursors, and glassmorphism palettes ready to drop into your next project.
                </p>
                <Link href="/elements">
                  <Button size="lg" className="w-fit rounded-full bg-primary hover:bg-primary/90 text-white border-none shadow-lg shadow-primary/20">
                    Browse Library
                  </Button>
                </Link>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-8">
                  <div className="aspect-square rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between hover:bg-white/10 transition-colors">
                     <div className="w-8 h-8 rounded-full border-2 border-primary/50 animate-spin" />
                     <span className="text-sm font-medium text-white/70">Preloaders</span>
                  </div>
                  <div className="aspect-square rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between hover:bg-white/10 transition-colors">
                     <MousePointer2 className="w-6 h-6 text-primary/70" />
                     <span className="text-sm font-medium text-white/70">Cursors</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="aspect-square rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between hover:bg-white/10 transition-colors">
                     <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-primary to-blue-500" />
                     <span className="text-sm font-medium text-white/70">Gradients</span>
                  </div>
                  <div className="aspect-square rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between hover:bg-white/10 transition-colors">
                     <Move className="w-6 h-6 text-primary/70" />
                     <span className="text-sm font-medium text-white/70">Motions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

import { MousePointer2, Move } from "lucide-react";
