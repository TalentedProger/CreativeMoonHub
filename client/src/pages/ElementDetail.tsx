import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useElement } from "@/hooks/use-elements";
import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Loader2 } from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";
import { ElementPreview } from "@/components/ElementPreview";
import { Button } from "@/components/ui/button";

export default function ElementDetail() {
  const [, params] = useRoute("/elements/:id");
  const id = params ? parseInt(params.id) : 0;
  const { data: element, isLoading } = useElement(id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (!element) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white">
        <h1 className="text-2xl font-bold mb-4">Element not found</h1>
        <Link href="/elements">
          <Button variant="outline">Back to Library</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      
      <main className="relative z-10 pt-32 pb-20 px-4 max-w-7xl mx-auto">
        <Link href="/elements">
          <Button variant="ghost" className="mb-8 text-white/50 hover:text-white pl-0">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Library
          </Button>
        </Link>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono mb-4 uppercase tracking-widest border border-primary/20">
                {element.type}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold font-display tracking-tight mb-4">
                {element.title}
              </h1>
              <p className="text-lg text-white/60 leading-relaxed">
                {element.description}
              </p>
            </div>
            
            <div className="glass-panel rounded-2xl p-1 border border-white/10 bg-black/50">
              <ElementPreview element={element} />
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              Source Code
            </h3>
            {element.codeSnippet ? (
              <CodeBlock code={element.codeSnippet} />
            ) : (
              <div className="p-8 rounded-xl bg-white/5 border border-white/10 text-center text-white/30 italic">
                No code snippet available for this element.
              </div>
            )}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
