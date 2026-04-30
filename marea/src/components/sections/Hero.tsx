import { siteContent } from "@/content/site";
import { motion } from "framer-motion";

export function Hero() {
  const { hero } = siteContent;

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="inicio" className="relative w-full h-[100dvh] flex items-end pb-12 md:pb-24 px-6 overflow-hidden">
      {/* Full-bleed background image with gradient overlay */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={hero.image} 
          alt="Borde Vivo" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-background/60 to-background z-10" />
      </div>

      <div className="container mx-auto relative z-20 flex justify-between items-end w-full">
        {/* Main Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-background/30 backdrop-blur-md border border-white/10 text-xs font-bold uppercase tracking-[0.2em] mb-6 md:mb-8 text-white rounded-full">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Proyecto de Título
          </div>
          
          <h1 className="text-[clamp(2.75rem,7vw,6rem)] font-display font-bold leading-[0.95] tracking-[-0.02em] text-white mb-5 uppercase">
            {hero.projectTitle}
          </h1>
          
          <p className="text-base md:text-xl text-white/80 max-w-xl text-balance mb-8 font-light">
            {hero.subtitle}
          </p>

          <button 
            onClick={() => scrollToSection("sistema")}
            className="group relative inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground font-display font-bold text-sm uppercase tracking-wider overflow-hidden transition-transform hover:scale-[1.02]"
          >
            <span className="relative z-10">Explorar el sistema</span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
          </button>
        </motion.div>

      </div>

    </section>
  );
}
