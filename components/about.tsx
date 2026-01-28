import Image from "next/image";

export default function About() {
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-20 md:py-32 px-4 md:px-6 bg-gradient-to-r from-amber-500/10 to-orange-500/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* Colonne gauche avec titre au-dessus de la photo */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-balance bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
                À propos de moi
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-primary to-primary/50 rounded-full mt-4"></div>
            </div>

            {/* Carte de profil avec design moderne */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative bg-gradient-to-br from-card to-muted/30 rounded-2xl p-8 md:p-10 border border-border/50 shadow-2xl">
                <div className="flex flex-col items-center">
                  {/* Photo de profil avec effet de brillance */}
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-md opacity-30 animate-pulse"></div>
                    <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full border-4 border-background overflow-hidden shadow-xl">
                      <Image
                        src="/pdp.jpg"
                        alt="Photo de profil de RANDRIANAHARINJAKA Joe Sylvain"
                        fill
                        sizes="(max-width: 768px) 192px, 224px"
                        className="object-cover"
                        priority
                      />
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-foreground mb-2">RANDRIANAHARINJAKA <span className="text-[#0844ACFF]">Joe Sylvain</span></h3>
                  <p className="text-muted-foreground text-center mb-6">Développeur Full-Stack & Mobile</p>
                </div>
              </div>
            </div>
          </div>

          {/* Colonne droite avec contenu */}
          <div className="space-y-8">
            <div className="space-y-6">
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed bg-gradient-to-r from-foreground/90 to-foreground/70 bg-clip-text text-transparent">
                Je suis un <span className="font-semibold text-foreground">développeur passionné</span> spécialisé dans la création d'applications web et mobile modernes, performantes et évolutives. Mon expertise couvre l'ensemble du cycle de développement, de la conception à la mise en production.
              </p>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Actuellement, je me concentre sur des projets innovants utilisant <span className="font-semibold text-[#0844ACFF]">Next.js</span>, <span className="font-semibold text-[#0844ACFF]">NestJS</span>, et des architectures cloud modernes. J'aime transformer des idées complexes en solutions élégantes et efficaces.
              </p>
            </div>

            {/* Section spécialités avec design amélioré */}
            <div className="pt-4">
              <h3 className="text-2xl font-semibold mb-6 text-foreground">Mes spécialités</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-card to-muted/20 p-5 rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-300 group hover:scale-[1.02]">
                  <div className="flex items-start gap-3">
                    <div className="w-3 h-3 rounded-full bg-primary mt-2 group-hover:scale-125 transition-transform"></div>
                    <div>
                      <h4 className="font-bold text-foreground mb-2">Développement Full-Stack</h4>
                      <p className="text-sm text-muted-foreground">Applications complètes de la base de données à l'interface utilisateur</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-card to-muted/20 p-5 rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-300 group hover:scale-[1.02]">
                  <div className="flex items-start gap-3">
                    <div className="w-3 h-3 rounded-full bg-primary mt-2 group-hover:scale-125 transition-transform"></div>
                    <div>
                      <h4 className="font-bold text-foreground mb-2">Design & UX</h4>
                      <p className="text-sm text-muted-foreground">Interfaces intuitives et expériences utilisateur optimisées</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-card to-muted/20 p-5 rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-300 group hover:scale-[1.02]">
                  <div className="flex items-start gap-3">
                    <div className="w-3 h-3 rounded-full bg-primary mt-2 group-hover:scale-125 transition-transform"></div>
                    <div>
                      <h4 className="font-bold text-foreground mb-2">Architecture</h4>
                      <p className="text-sm text-muted-foreground">Systèmes scalables et maintenables avec les meilleures pratiques</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* CTA */}
            <div className="pt-6">
              <button 
                onClick={scrollToProjects}
                className="group relative px-8 py-3 bg-[#509C8BFF] from-primary to-primary/80 text-primary-foreground font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:scale-105"
              >
                <span className="relative z-10">Voir mes projets</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}