import { siteContent } from "@/content/site";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Instruments() {
  const { instruments } = siteContent;

  return (
    <section id="instrumentos" className="py-32 px-6 bg-card border-t border-border/20">
      <div className="container mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12 relative">
          <div className="max-w-3xl">
            <span className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-4 block">
              05 // Soportes
            </span>
            <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] font-display font-bold leading-[1.1] tracking-tight mb-6">
              {instruments.sectionTitle}
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-muted-foreground text-balance max-w-[65ch]">
              {instruments.description}
            </p>
          </div>
          <div className="hidden md:block absolute right-0 top-0 font-display text-[8rem] leading-none font-bold text-white/5 select-none">
            05
          </div>
        </div>

        {/* Social Media & Infographics - Masonry-style layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Feature Card - Social Mockup 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-background border border-border/50 group relative overflow-hidden flex flex-col"
          >
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="p-8 md:p-12 relative z-10 flex flex-col h-full justify-between">
              <div>
                <span className="inline-block px-3 py-1 bg-primary text-white text-xs font-bold uppercase tracking-widest mb-6">
                  Prevención Digital
                </span>
                <h3 className="font-display text-4xl font-bold mb-4">{instruments.socialMedia[0].caption}</h3>
              </div>
              
              <div className="mt-12 w-full aspect-square md:aspect-[4/3] bg-muted relative overflow-hidden border border-border">
                <img 
                  src={instruments.socialMedia[0].image} 
                  alt="Social Media Preview" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Secondary Social Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-background border border-border/50 p-8 group relative overflow-hidden flex-1"
            >
               <h3 className="font-display text-2xl font-bold mb-6">{instruments.socialMedia[1].caption}</h3>
               <div className="w-full aspect-[4/3] bg-muted relative overflow-hidden border border-border">
                <img 
                  src={instruments.socialMedia[1].image} 
                  alt="Social Media Preview" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </motion.div>

            {/* Infographics List */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-primary text-primary-foreground p-8 flex flex-col justify-center flex-1"
            >
              <h3 className="font-mono text-sm uppercase tracking-widest mb-8 opacity-80">
                Piezas Editoriales
              </h3>
              <ul className="space-y-6">
                {instruments.infographics.map((info, idx) => (
                  <li key={idx} className="border-b border-primary-foreground/20 pb-6 last:border-0 last:pb-0">
                    <h4 className="font-display font-bold text-xl mb-2 flex items-center justify-between">
                      {info.title}
                      <ArrowRight size={20} className="opacity-50" />
                    </h4>
                    <p className="text-primary-foreground/80 text-sm">
                      {info.description}
                    </p>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
