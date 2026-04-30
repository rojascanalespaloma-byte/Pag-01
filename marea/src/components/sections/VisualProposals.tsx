import { useState } from "react";
import { siteContent } from "@/content/site";
import { motion, AnimatePresence } from "framer-motion";
import { X, Maximize2, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export function VisualProposals() {
  const { visualProposals } = siteContent;
  const [selectedImage, setSelectedImage] = useState<{src: string, alt: string} | null>(null);

  return (
    <section id="propuestas" className="py-32 px-6 bg-background">
      <div className="container mx-auto max-w-[100rem]">
        
        {/* Section Header */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12 relative px-4 md:px-12">
          <div className="max-w-3xl">
            <span className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-4 block">
              04 // Implementación
            </span>
            <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] font-display font-bold leading-[1.1] tracking-tight mb-6">
              {visualProposals.sectionTitle}
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-muted-foreground text-balance max-w-[65ch]">
              {visualProposals.description}
            </p>
          </div>
          <div className="hidden md:block absolute right-12 top-0 font-display text-[8rem] leading-none font-bold text-white/5 select-none">
            04
          </div>
        </div>

        {/* Gallery - Horizontal row of large cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 px-4 md:px-12">
          {visualProposals.gallery.map((proposal, idx) => (
            <motion.div 
              key={proposal.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group flex flex-col gap-6"
            >
              <div 
                className="relative aspect-[3/4] overflow-hidden bg-card cursor-zoom-in"
                onClick={() => setSelectedImage({ src: proposal.afterImage, alt: `Propuesta: ${proposal.title}` })}
              >
                <img 
                  src={proposal.afterImage} 
                  alt={`Propuesta: ${proposal.title}`} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="bg-primary text-white p-4 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <Maximize2 size={24} />
                  </div>
                </div>
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className="bg-black/60 backdrop-blur-md text-white px-3 py-1.5 text-xs font-mono uppercase tracking-widest">
                    {proposal.location}
                  </span>
                </div>
              </div>
              
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-border/50 pb-4">
                  <h3 className="font-display text-2xl font-bold">{proposal.title}</h3>
                  <span className="font-mono text-muted-foreground text-sm">04.{idx + 1}</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {proposal.description}
                </p>
                <button 
                  onClick={() => setSelectedImage({ src: proposal.beforeImage, alt: `Antes: ${proposal.title}` })}
                  className="text-primary text-sm font-bold uppercase tracking-wider flex items-center gap-2 hover:gap-4 transition-all w-fit"
                >
                  Ver situación actual <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={!!selectedImage} onOpenChange={(open) => !open && setSelectedImage(null)}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 border-0 bg-transparent shadow-none [&>button]:text-white [&>button]:bg-black/50 [&>button]:rounded-none [&>button]:p-4 [&>button]:top-4 [&>button]:right-4">
          <DialogTitle className="sr-only">Imagen ampliada</DialogTitle>
          <DialogDescription className="sr-only">{selectedImage?.alt}</DialogDescription>
          {selectedImage && (
            <div className="relative w-full h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-background/95 backdrop-blur-xl border border-border/50 p-4 md:p-12">
              <img 
                src={selectedImage.src} 
                alt={selectedImage.alt} 
                className="w-full h-full object-contain"
              />
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black text-white px-6 py-3 font-mono text-sm tracking-widest uppercase border border-white/20">
                {selectedImage.alt}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
