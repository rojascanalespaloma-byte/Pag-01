import { siteContent } from "@/content/site";
import { Mail, Instagram, Linkedin, ArrowUpRight } from "lucide-react";

export function About() {
  const { about } = siteContent;

  return (
    <section id="sobre-el-proyecto" className="py-32 px-6 bg-card border-t border-border/20">
      <div className="container mx-auto max-w-7xl">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
          
          {/* Left: Author Image / Abstract gradient */}
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:mx-0 overflow-hidden border border-border/50 group">
            {/* Abstract Gradient Placeholder */}
            <div className="absolute inset-0 bg-gradient-to-tr from-background via-card to-primary/20 z-0" />
            <img 
              src={about.author.portrait} 
              alt={`Retrato de ${about.author.name}`}
              className="w-full h-full object-cover relative z-10 opacity-90 mix-blend-luminosity grayscale group-hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-background to-transparent z-20">
              <span className="text-primary font-mono text-xs uppercase tracking-widest">Autora</span>
              <h3 className="font-display font-bold text-4xl mt-2">{about.author.name}</h3>
            </div>
          </div>

          {/* Right: Bio & Contact */}
          <div className="flex flex-col">
            <span className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-4 block">
              07 // Créditos
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold leading-[1.1] tracking-tight mb-10">
              {about.sectionTitle}
            </h2>

            <p className="text-base md:text-lg leading-relaxed text-muted-foreground text-balance mb-12">
              {about.author.bio}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 mb-16">
              
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-6 pb-4 border-b border-border/50">
                  Contexto
                </h4>
                <ul className="space-y-4 font-display text-lg">
                  <li className="flex flex-col">
                    <span className="text-sm font-mono text-muted-foreground mb-1">Instancia</span>
                    <span className="font-bold">{about.academic.context}</span>
                  </li>
                  <li className="flex flex-col">
                    <span className="text-sm font-mono text-muted-foreground mb-1">Disciplina</span>
                    <span className="font-bold">{about.academic.discipline}</span>
                  </li>
                  <li className="flex flex-col">
                    <span className="text-sm font-mono text-muted-foreground mb-1">Institución</span>
                    <span className="font-bold">{about.academic.university}</span>
                  </li>
                  <li className="flex flex-col">
                    <span className="text-sm font-mono text-muted-foreground mb-1">Año</span>
                    <span className="font-bold">{about.academic.year}</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-6 pb-4 border-b border-border/50">
                  Contacto
                </h4>
                <ul className="space-y-6">
                  <li>
                    <a href={`mailto:${about.contact.email}`} className="flex items-center gap-4 text-xl font-display font-bold hover:text-primary transition-colors group">
                      <Mail size={24} className="text-muted-foreground group-hover:text-primary" />
                      <span className="border-b border-transparent group-hover:border-primary transition-colors">{about.contact.email}</span>
                      <ArrowUpRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-2" />
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex items-center gap-4 text-xl font-display font-bold hover:text-primary transition-colors group">
                      <Instagram size={24} className="text-muted-foreground group-hover:text-primary" />
                      <span className="border-b border-transparent group-hover:border-primary transition-colors">{about.contact.instagram}</span>
                      <ArrowUpRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-2" />
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex items-center gap-4 text-xl font-display font-bold hover:text-primary transition-colors group">
                      <Linkedin size={24} className="text-muted-foreground group-hover:text-primary" />
                      <span className="border-b border-transparent group-hover:border-primary transition-colors">{about.contact.linkedin}</span>
                      <ArrowUpRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-2" />
                    </a>
                  </li>
                </ul>
              </div>

            </div>

            <div className="mt-auto pt-8 border-t border-border/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-sm font-mono text-muted-foreground">
              <p>© {new Date().getFullYear()} {about.author.name}. Todos los derechos reservados.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
