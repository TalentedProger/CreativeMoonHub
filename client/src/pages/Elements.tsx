import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useElements, useCreateElement } from "@/hooks/use-elements";
import { motion } from "framer-motion";
import { Plus, Loader2, Code2, MousePointer2, Move, Palette } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { InsertElement } from "@shared/schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertElementSchema } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Link } from "wouter";

export default function Elements() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const { data: elements, isLoading } = useElements(activeTab === "all" ? undefined : activeTab);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const createElement = useCreateElement();

  const form = useForm<InsertElement>({
    resolver: zodResolver(insertElementSchema),
    defaultValues: {
      title: "",
      description: "",
      type: "animation",
      codeSnippet: "",
      previewUrl: "",
    },
  });

  const onSubmit = (data: InsertElement) => {
    createElement.mutate(data, {
      onSuccess: () => {
        setIsDialogOpen(false);
        form.reset();
      },
    });
  };

  const categories = [
    { id: "all", label: "All Elements", icon: null },
    { id: "preloader", label: "Preloaders", icon: Loader2 },
    { id: "cursor", label: "Cursors", icon: MousePointer2 },
    { id: "animation", label: "Animations", icon: Move },
    { id: "palette", label: "Palettes", icon: Palette },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-primary/10 via-black to-black z-0 pointer-events-none" />
      <Navigation />

      <main className="relative z-10 pt-32 pb-20 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold font-display tracking-tighter mb-4"
          >
            Elements Library
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/60 max-w-xl mb-8"
          >
            A curated collection of UI components, snippets, and visual effects for modern web development.
          </motion.p>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/10">
                <Plus className="w-4 h-4 mr-2" /> Contribute Element
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#0a0a0a] border-white/10 text-white sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl font-display">Add Element</DialogTitle>
              </DialogHeader>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-4">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Title</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. Liquid Button" {...field} className="bg-white/5 border-white/10 focus:border-primary/50" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-white/5 border-white/10 focus:border-primary/50">
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-[#1a1a1a] border-white/10 text-white">
                            <SelectItem value="preloader">Preloader</SelectItem>
                            <SelectItem value="cursor">Cursor</SelectItem>
                            <SelectItem value="animation">Animation</SelectItem>
                            <SelectItem value="palette">Palette</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                          <Textarea placeholder="How it works..." {...field} className="bg-white/5 border-white/10 focus:border-primary/50" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="codeSnippet"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Code Snippet</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="// React/TS Code here..." 
                            {...field} 
                            value={field.value || ''} 
                            className="bg-white/5 border-white/10 focus:border-primary/50 font-mono text-xs min-h-[150px]" 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={createElement.isPending}>
                    {createElement.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Adding...
                      </>
                    ) : (
                      "Add to Library"
                    )}
                  </Button>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="w-full mb-12">
          <TabsList className="w-full flex justify-center bg-transparent border-b border-white/10 rounded-none h-auto p-0 gap-4 md:gap-8 overflow-x-auto">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <TabsTrigger 
                  key={cat.id} 
                  value={cat.id}
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary text-white/50 hover:text-white/80 py-4 px-2"
                >
                  {Icon && <Icon className="w-4 h-4 mr-2" />}
                  {cat.label}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </Tabs>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-[200px] rounded-2xl bg-white/5 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {elements?.map((element, index) => (
              <Link key={element.id} href={`/elements/${element.id}`}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 hover:border-primary/50 transition-all cursor-pointer h-full hover:shadow-[0_0_30px_-5px_rgba(139,92,246,0.15)]"
                >
                  <div className="absolute top-4 right-4 text-xs font-mono px-2 py-1 rounded bg-white/5 text-white/40 uppercase tracking-widest group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                    {element.type}
                  </div>
                  
                  <div className="mb-6 mt-2">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      {element.type === 'preloader' && <Loader2 className="w-6 h-6 text-white/70 group-hover:text-primary" />}
                      {element.type === 'cursor' && <MousePointer2 className="w-6 h-6 text-white/70 group-hover:text-primary" />}
                      {element.type === 'animation' && <Move className="w-6 h-6 text-white/70 group-hover:text-primary" />}
                      {element.type === 'palette' && <Palette className="w-6 h-6 text-white/70 group-hover:text-primary" />}
                    </div>
                    
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{element.title}</h3>
                    <p className="text-sm text-white/50 line-clamp-2">{element.description}</p>
                  </div>
                  
                  <div className="flex items-center text-xs text-white/30 font-mono group-hover:text-white/60 transition-colors">
                    <Code2 className="w-3 h-3 mr-2" />
                    View Source
                  </div>
                </motion.div>
              </Link>
            ))}
            
            {elements?.length === 0 && (
              <div className="col-span-full py-20 text-center text-white/40">
                <p>No elements found in this category.</p>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
