import { siteContent } from "@/content/site";
import { motion } from "framer-motion";

export function DesignSystem() {
  const { designSystem } = siteContent;

  return (
    <section id="sistema" className="py-32 px-6 relative bg-background border-t border-border/20">
      <div className="container mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12 relative">
          <div className="max-w-3xl">
            <span className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-4 block">
              03 // El Lenguaje
            </span>
            <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] font-display font-bold leading-[1.1] tracking-tight mb-6">
              {designSystem.sectionTitle}
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-muted-foreground text-balance max-w-[65ch]">
              {designSystem.description}
            </p>
          </div>
          <div className="hidden md:block absolute right-0 top-0 font-display text-[8rem] leading-none font-bold text-white/5 select-none">
            03
          </div>
        </div>

        {/* Specimen: Alert Levels as vertical tiles */}
        <div className="mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 h-[600px] border border-border/50">
            {designSystem.alertLevels.map((level, idx) => (
              <motion.div 
                key={level.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative flex flex-col justify-between p-8 border-b md:border-b-0 md:border-r border-border/50 last:border-0 overflow-hidden group"
                style={{ backgroundColor: level.color }}
              >
                {/* Gradient overlay for text legibility on colored backgrounds */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent mix-blend-multiply" />
                
                <div className="relative z-10 flex justify-between items-start">
                  <span className="font-mono text-white/70 text-sm tracking-widest">{level.color}</span>
                  <span className="font-mono text-white/70 text-sm tracking-widest">Nº 0{idx + 1}</span>
                </div>
                
                <div className="relative z-10">
                  <h4 className="font-display font-bold text-4xl mb-4 text-white uppercase tracking-tight">
                    {level.name}
                  </h4>
                  <p className="text-white/90 text-lg font-medium">
                    {level.action}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Typography & Accessibility */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <h3 className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-12">
              Jerarquía Tipográfica
            </h3>
            <div className="space-y-16">
              <div className="border-b border-border/50 pb-12">
                <div className="font-display text-6xl font-bold mb-4 tracking-tighter">Space Grotesk</div>
                <div className="font-display text-2xl mb-6 text-white/70">Aa Bb Cc 01 02 03</div>
                <p className="text-muted-foreground text-lg">{designSystem.typography.primary}</p>
              </div>
              <div>
                <div className="font-sans text-5xl mb-4 tracking-tight">Inter</div>
                <div className="font-sans text-xl mb-6 text-white/70">Aa Bb Cc 01 02 03</div>
                <p className="text-muted-foreground text-lg">{designSystem.typography.secondary}</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-12">
              Criterios Ópticos
            </h3>
            <ul className="space-y-8">
              {designSystem.accessibility.map((item, idx) => (
                <motion.li 
                  key={idx} 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-6 p-6 bg-card border border-border/50"
                >
                  <div className="text-primary font-mono text-sm tracking-widest shrink-0 mt-1">
                    0{idx + 1}
                  </div>
                  <p className="text-xl text-foreground font-light">{item}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}
