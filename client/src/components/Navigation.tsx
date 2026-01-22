import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Code2, Home, Layers, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Home", icon: Home },
    { href: "/projects", label: "Projects", icon: Layers },
    { href: "/elements", label: "Library", icon: Code2 },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
      <nav className="glass-panel rounded-full px-6 py-3 flex items-center gap-2">
        <Link href="/" className="mr-4 flex items-center gap-2 font-bold text-xl tracking-tighter">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center neon-border">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="hidden sm:inline bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
            Sokurov Tech
          </span>
        </Link>

        <div className="flex items-center gap-1">
          {links.map((link) => {
            const isActive = location === link.href;
            const Icon = link.icon;
            
            return (
              <Link key={link.href} href={link.href}>
                <div
                  className={cn(
                    "relative px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium transition-colors cursor-pointer",
                    isActive ? "text-white" : "text-white/50 hover:text-white/80"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-white/10 rounded-full border border-white/5"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <Icon className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">{link.label}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
