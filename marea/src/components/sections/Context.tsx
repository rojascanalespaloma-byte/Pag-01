import { siteContent } from "@/content/site";
import { motion } from "framer-motion";
import { FileText, EyeOff, Map, AlertTriangle } from "lucide-react";

const IconMap: Record<string, React.ElementType> = {
  FileText,
  EyeOff,
  Map,
  AlertTriangle
};

export function Context() {
  const { context, hero } = siteContent;

  return (
    <section id="contexto" className="py-32 px-6 relative">
      <div className="container mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12 relative">
          <div className="max-w-3xl">
            <span className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-4 block">
              02 // El Escenario
            </span>
            <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] font-display font-bold leading-[1.1] tracking-tight mb-6">
              {context.sectionTitle}
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-muted-foreground text-balance max-w-[65ch]">
              {context.description}
            </p>
          </div>
          <div className="hidden md:block absolute right-0 top-0 font-display text-[8rem] leading-none font-bold text-white/5 select-none">
            02
          </div>
        </div>

        {/* Anchor Fact (Moved from Hero) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32 p-12 bg-card border border-border/50 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
            <div className="text-[8rem] md:text-[10rem] font-display font-bold leading-none tracking-tighter text-primary">
              {hero.anchorFact.number}
            </div>
            <div>
              <p className="text-2xl md:text-4xl font-light leading-snug mb-6 text-white/90">
                {hero.anchorFact.text}
              </p>
              <p className="text-sm text-muted-foreground uppercase tracking-widest font-mono">
                Fuente: {hero.anchorFact.source}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Insights Grid */}
        <div className="mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {context.insights.map((insight, idx) => {
              const Icon = IconMap[insight.icon] || AlertTriangle;
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-card/50 border border-border/50 p-8 flex flex-col h-full hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="mb-8 w-12 h-12 bg-background border border-border/50 flex items-center justify-center text-primary">
                    <Icon size={24} />
                  </div>
                  <h4 className="font-display font-bold text-2xl mb-4 text-foreground">{insight.title}</h4>
                  <p className="text-muted-foreground leading-relaxed flex-grow">
                    {insight.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Affected Users */}
        <div className="border-t border-border/50 pt-16">
          <h3 className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-12">
            Población en Riesgo
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {context.affectedUsers.map((user, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, opacity: 0 }}
                whileInView={{ opacity: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start gap-4"
              >
                <span className="w-6 h-6 rounded-full border border-primary text-primary flex items-center justify-center font-mono text-xs shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-lg font-display tracking-wide text-foreground">{user}</span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
