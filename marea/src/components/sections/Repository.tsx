import { useState } from "react";
import { siteContent } from "@/content/site";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Image as ImageIcon, LayoutTemplate, Download } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TypeIconMap: Record<string, React.ElementType> = {
  pdf: FileText,
  img: ImageIcon,
  vector: LayoutTemplate,
};

export function Repository() {
  const { repository } = siteContent;
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredItems = repository.items.filter(
    item => activeFilter === "all" || item.type === activeFilter
  );

  return (
    <section id="repositorio" className="py-32 px-6 bg-background">
      <div className="container mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12 relative">
          <div className="max-w-3xl">
            <span className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-4 block">
              06 // Descargables
            </span>
            <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] font-display font-bold leading-[1.1] tracking-tight mb-6">
              {repository.sectionTitle}
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-muted-foreground text-balance max-w-[65ch]">
              {repository.description}
            </p>
          </div>
          <div className="hidden md:block absolute right-0 top-0 font-display text-[8rem] leading-none font-bold text-white/5 select-none">
            06
          </div>
        </div>

        <div className="mb-16">
          <Tabs defaultValue="all" className="w-full" onValueChange={setActiveFilter}>
            <div className="overflow-x-auto pb-4 scrollbar-none border-b border-border/50">
              <TabsList className="bg-transparent h-auto p-0 flex gap-8">
                {repository.categories.map((category) => (
                  <TabsTrigger 
                    key={category.id} 
                    value={category.id}
                    className="px-0 py-4 font-mono text-sm tracking-widest uppercase data-[state=active]:bg-transparent data-[state=active]:text-primary text-muted-foreground border-b-2 border-transparent data-[state=active]:border-primary rounded-none"
                  >
                    {category.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
          </Tabs>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const Icon = TypeIconMap[item.type] || FileText;
              
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={item.id}
                  className="group relative bg-card border border-border/50 p-8 flex flex-col hover:-translate-y-2 transition-all duration-300"
                >
                  {/* Left Accent Bar on Hover */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-300" />
                  
                  <div className="flex justify-between items-start mb-8">
                    <div className="p-4 bg-background border border-border/50 text-primary">
                      <Icon size={28} />
                    </div>
                    <span className="text-xs font-mono text-muted-foreground tracking-widest">
                      {item.size}
                    </span>
                  </div>
                  
                  <h4 className="font-display font-bold text-2xl mb-4 pr-4">{item.title}</h4>
                  <p className="text-muted-foreground mb-12 flex-grow text-sm leading-relaxed">
                    {item.description}
                  </p>
                  
                  <a 
                    href={item.href} 
                    download
                    className="flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-white hover:text-primary transition-colors mt-auto"
                  >
                    <Download size={18} />
                    Descargar Archivo
                  </a>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
