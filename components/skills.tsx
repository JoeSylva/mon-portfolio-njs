"use client"

import { useState } from "react"
import { 
  Code, 
  Server, 
  Palette, 
  ChevronRight,
  Sparkles,
  CheckCircle,
  Zap
} from "lucide-react"

export default function Skills() {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)

  const skillsCategories = [
    {
      category: "Frontend",
      icon: <Code className="w-6 h-6" />,
      skills: ["React", "Next.js", "TypeScript", "TailwindCSS", "Shadcn/UI", "Bootstrap", "HTML5/CSS3", "Flutter"],
      color: "from-blue-500 to-cyan-400",
      description: "Création d'interfaces modernes et réactives"
    },
    {
      category: "Backend",
      icon: <Server className="w-6 h-6" />,
      skills: ["Nest.js", "PHP", "Laravel", "REST APIs", "PostgreSQL", "MYSQL", "SQLite"],
      color: "from-green-500 to-emerald-400",
      description: "Développement serveur et gestion de données"
    },
    {
      category: "Design",
      icon: <Palette className="w-6 h-6" />,
      skills: ["UI/UX", "Responsive Design"],
      color: "from-purple-500 to-pink-400",
      description: "Conception d'expériences utilisateur intuitives"
    },
  ]

  // Calcul du niveau basé sur l'index (pour l'animation)
  const getSkillLevel = (skill: string, index: number) => {
    const baseLevels: Record<string, number> = {
      "React": 95, "Next.js": 90, "TypeScript": 88, "Flutter": 85,
      "Nest.js": 88, "PHP": 90, "Laravel": 92,
      "UI/UX": 85, "Responsive Design": 92,
      "TailwindCSS": 92, "Shadcn/UI": 85, "Bootstrap": 80,
      "HTML5/CSS3": 95, "REST APIs": 92,
      "PostgreSQL": 87, "MYSQL": 90, "SQLite": 82
    }
    return baseLevels[skill] || Math.min(85 + (index * 2), 95)
  }

  return (
    <section id="skills" className="py-24 px-4 md:px-6 bg-gradient-to-r from-amber-500/10 to-orange-500/10 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-primary/5 -z-10" />
      <div className="absolute top-20 right-10 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Header section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Stack Technique
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
              Mes Compétences
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Une expertise ciblée dans les technologies modernes pour le développement web et mobile
          </p>
          
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto rounded-full mt-6" />
        </div>

        {/* Skills Grid - Main content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillsCategories.map((category, idx) => (
            <div
              key={idx}
              className="group relative bg-gradient-to-br from-card/90 to-card border border-border/50 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
              onMouseEnter={() => setHoveredCategory(category.category)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              {/* Category Header with Icon */}
              <div className="flex items-start gap-4 mb-6">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color}/10 ${category.color}/5 group-hover:scale-110 transition-transform duration-300`}>
                  <div className={`bg-gradient-to-br ${category.color} bg-clip-text text-transparent`}>
                    {category.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-1">{category.category}</h3>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </div>
                <div className={`transition-opacity duration-300 ${hoveredCategory === category.category ? 'opacity-100' : 'opacity-0'}`}>
                  <ChevronRight className="w-5 h-5 text-primary" />
                </div>
              </div>

              {/* Skills List with Visual Indicators */}
              <div className="space-y-3">
                {category.skills.map((skill, skillIdx) => {
                  const level = getSkillLevel(skill, skillIdx)
                  return (
                    <div 
                      key={skillIdx}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors duration-200 group/skill"
                    >
                      {/* Skill Indicator */}
                      <div className="relative">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`} />
                        <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${category.color} animate-ping opacity-20`} />
                      </div>
                      
                      {/* Skill Name */}
                      <span className="flex-1 text-sm font-medium text-foreground group-hover/skill:text-primary transition-colors">
                        {skill}
                      </span>
                      
                      {/* Skill Level Indicator */}
                      <div className="hidden sm:block w-16">
                        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full bg-gradient-to-r ${category.color} transition-all duration-700`}
                            style={{ width: `${level}%` }}
                          />
                        </div>
                      </div>
                      
                      {/* Level Badge (mobile) */}
                      <div className="sm:hidden">
                        <div className={`px-2 py-0.5 text-xs font-semibold rounded-md bg-gradient-to-r ${category.color}/10 text-foreground`}>
                          {level}%
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Hover Gradient Overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:via-primary/2 group-hover:to-primary/0 transition-all duration-500 -z-10" />
            </div>
          ))}
        </div>

        {/* Additional Info Section */}
        <div className="bg-gradient-to-r from-card/50 to-card/30 rounded-2xl p-8 border border-border/50">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-yellow-500" />
                <h4 className="font-semibold text-foreground">Stack Complète</h4>
              </div>
              <p className="text-sm text-muted-foreground">
                Expertise couvrant tout le cycle de développement, du frontend au backend et à la base de données.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <h4 className="font-semibold text-foreground">Approche Pragmatique</h4>
              </div>
              <p className="text-sm text-muted-foreground">
                Sélection des technologies les plus adaptées aux besoins spécifiques de chaque projet.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card/50 rounded-xl p-4 text-center border border-border/30">
            <div className="text-2xl font-bold text-primary mb-1">
              {skillsCategories.reduce((total, cat) => total + cat.skills.length, 0)}
            </div>
            <div className="text-xs text-muted-foreground">Technologies</div>
          </div>
          
          <div className="bg-card/50 rounded-xl p-4 text-center border border-border/30">
            <div className="text-2xl font-bold text-primary mb-1">3</div>
            <div className="text-xs text-muted-foreground">Domaines</div>
          </div>
          
          <div className="bg-card/50 rounded-xl p-4 text-center border border-border/30">
            <div className="text-2xl font-bold text-primary mb-1">90%</div>
            <div className="text-xs text-muted-foreground">Polyvalence</div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Prêt à mettre ces compétences au service de votre projet
            <ChevronRight className="w-4 h-4" />
          </p>
        </div>
      </div>
    </section>
  )
}