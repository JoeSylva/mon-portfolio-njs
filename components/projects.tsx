"use client"

import { useState } from "react"
import { ExternalLink, Github, Eye, Star, Calendar, ArrowUpRight, Users, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const projects = [
    {
      title: "Portfolio Personnel",
      company: "Projet Personnel",
      description: "Site portfolio moderne présentant mes compétences, projets et expériences professionnelles",
      detailedDescription: [
        "Design moderne et responsive avec animations",
        "Présentation interactive de mes projets",
        "Section compétences avec visualisations",
        "Formulaire de contact fonctionnel",
        "Optimisation SEO et performances"
      ],
      tags: ["Next.js", "TypeScript", "TailwindCSS", "Shadcn/UI", "Framer Motion", "Vercel"],
      status: "En ligne",
      //date: "Décembre 2025 - Présent",
      metrics: {
        pages: 6,
        users: "Visiteurs",
        role: "Designer & Développeur"
      },
      links: {
        github: "https://github.com/JoeSylva/mon-portfolio-njs",
        demo: "https://mon-portfolio-njs.vercel.app/",
        details: "https://mon-portfolio-njs.vercel.app/"
      },
      image: "/portfolio.png",
      featured: true
    },
    {
      title: "Plateforme de Gestion de Salon",
      company: "Skinscare",
      description: "Plateforme complète de gestion de salon avec réservations en ligne, gestion de caisse, employés et stocks",
      detailedDescription: [
        "Réservations en ligne pour épilation, soins et massages",
        "Gestion de caisse et transactions financières",
        "Suivi des employés et gestion des congés",
        "Gestion des produits et stocks",
        "Tableau de bord analytique en temps réel"
      ],
      tags: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Shadcn/UI", "TailwindCSS"],
      status: "En développement",
      date: "Août 2025 - Présent",
      metrics: {
        modules: 8,
        users: "Multi-centres",
        role: "Full-Stack Développeur"
      },
      links: {
        github: "https://github.com/JoeSylva",
        demo: "http://213.199.34.123:3000/",
        details: "http://213.199.34.123:3000/"
      },
      image: "/skinscare.PNG",
      featured: true
    },
    {
      title: "MadaZef - Plateforme Entreprises",
      company: "Economic Development Board of Madagascar",
      description: "Plateforme pour les démarches d'obtention du statut d'entreprise franche en ligne",
      detailedDescription: [
        "Gestion complète des démarches administratives en ligne",
        "Workflow de validation multi-niveaux",
        "Documentation numérique et suivi de dossier",
        "Interface administrateur complète"
      ],
      tags: ["Next.js", "TypeScript", "Spring Boot", "PostgreSQL", "React","Material UI", "TailwindCSS"],
      status: "Complété",
      date: "Mars - Juillet 2025",
      metrics: {
        modules: 2,
        users: "Entreprises",
        role: "Full-Stack Développeur"
      },
      links: {
        github: "#",
        demo: "#",
        details: "#"
      },
      image: "/Capture1.PNG",
      featured: false
    },
    {
      title: "Gestion du Parc Matériel",
      company: "EDBM",
      description: "Système de traçage et gestion du cycle de vie du parc matériel",
      detailedDescription: [
        "Tracking des matériels en temps réel",
        "Gestion des maintenances et interventions",
        "Historique complet des mouvements",
        "Reporting et analytiques"
      ],
      tags: ["ReactJS", "Laravel", "MySQL", "TailwindCSS"],
      status: "Complété",
      date: "Mars - Juillet 2025",
      metrics: {
        modules: 1,
        users: "Administrateurs",
        role: "Full-Stack Développeur"
      },
      links: {
        github: "https://github.com/JoeSylva/gestion-parc-materiel-App",
        demo: "#",
        details: "#"
      },
      image: "/image.png", 
      featured: false
    },
    {
      title: "Sygefi - Application Mobile pour la saisie de Caisse",
      company: "SMMEC",
      description: "Application multiplateforme de saisie de caisse avec impression automatique",
      detailedDescription: [
        "Application mobile et desktop",
        "Synchronisation en temps réel",
        "Impression automatique des tickets",
        "Gestion des transactions journalières",
        "Mode hors-ligne disponible"
      ],
      tags: ["Flutter", "Laravel", "MySQL", "SQLite", "Dart"],
      status: "Production",
      date: "Juillet - Décembre 2022",
      metrics: {
        platforms: 2,
        users: "Caissiers",
        role: "Mobile Developer"
      },
      links: {
        github: "https://github.com/JoeSylva/sygefi--smmec-app",
        demo: "#",
        details: "#"
      },
      image: "/sygefi1.png", 
      featured: false
    },
    {
      title: "Gestion des Patrimoines",
      company: "Ministère de l'Intérieur",
      description: "Application web de gestion des acquisitions et mouvements de patrimoines",
      detailedDescription: [
        "Gestion complète du cycle de vie des patrimoines",
        "Historisation des mouvements",
        "Reporting administratif",
        "Interface de gestion multi-utilisateurs"
      ],
      tags: ["PHP", "Laravel", "MySQL", "Bootstrap", "JavaScript"],
      status: "Complété",
      date: "Décembre 2019 - Février 2020",
      metrics: {
        modules: 4,
        users: "Administration",
        role: "Web Developer"
      },
      links: {
        github: "https://github.com/JoeSylva",
        demo: "#",
        details: "#"
      },
      image: "/patrimoine.png", 
      featured: false
    },
  ]

  // Fonction pour gérer les clics sur les boutons de démo
  const handleDemoClick = (project: typeof projects[0]) => {
    if (project.title === "Portfolio Personnel") {
      // Pour le portfolio, on reste sur la même page
      alert("Vous êtes déjà sur mon portfolio ! Cette page montre le code source et les fonctionnalités de ce site.")
    } else if (project.title.includes("Plateforme de Gestion de Salon")) {
      window.open(project.links.demo, '_blank')
    } else {
      // Pour les projets non déployés
      alert(`Le projet "${project.title}" est une application interne développée pour ${project.company}.\n\nTechnologies utilisées: ${project.tags.join(', ')}\n\nContactez-moi pour plus d'informations ou une démonstration.`)
    }
  }

  // Fonction pour gérer les clics sur les boutons GitHub
  const handleGithubClick = (project: typeof projects[0]) => {
    window.open(project.links.github, '_blank')
  }

  return (
    <section id="projects" className="py-24 px-4 md:px-6 bg-gradient-to-r from-amber-500/10 to-orange-500/10 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background -z-10" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Réalisations Professionnelles
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
              Mes Projets
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Découvrez mes projets concrets qui démontrent mon expertise technique et mon approche de développement
          </p>
          
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto rounded-full mt-6" />
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className={`group relative bg-gradient-to-br from-card to-card/90 rounded-2xl border border-border/50 overflow-hidden hover:border-primary/30 transition-all duration-500 ${
                hoveredProject === idx ? "scale-[1.02] shadow-2xl" : "shadow-lg"
              } ${project.featured ? 'md:col-span-2 lg:col-span-1' : ''}`}
              onMouseEnter={() => setHoveredProject(idx)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Header with Status */}
              <div className="p-6 pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      {project.featured && (
                        <div className="flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-amber-500/20 to-amber-500/10 text-amber-500 rounded-full text-xs">
                          <Star className="w-3 h-3" />
                          <span>Projet phare</span>
                        </div>
                      )}
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        project.status === 'En développement' 
                          ? 'bg-blue-500/20 text-blue-500' 
                          : project.status === 'Production'
                          ? 'bg-green-500/20 text-green-500'
                          : project.status === 'En ligne'
                          ? 'bg-purple-500/20 text-purple-500'
                          : 'bg-gray-500/20 text-gray-500'
                      }`}>
                        {project.status}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-1">{project.title}</h3>
                    <p className="text-primary font-medium text-sm">{project.company}</p>
                  </div>
                  
                  <div className={`p-2 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 transition-transform duration-300 ${
                    hoveredProject === idx ? 'scale-110' : ''
                  }`}>
                    <ArrowUpRight className="w-5 h-5 text-primary" />
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{project.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    <span>{project.metrics.role}</span>
                  </div>
                </div>
              </div>

              {/* Image Preview */}
              <div className="relative h-40 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent overflow-hidden">
                {project.image ? (
                  <div className="relative w-full h-full">
                    <Image
                      src={project.image}
                      alt={`Capture d'écran - ${project.title}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-black/50 backdrop-blur-sm rounded-full p-3">
                        <Eye className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary/30 to-primary/20 rounded-full" />
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {project.company} • {project.metrics.role}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Content Footer */}
              <div className="p-6 pt-4">
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className={`px-2 py-1 rounded text-xs font-medium transition-all duration-300 ${
                        hoveredProject === idx
                          ? 'bg-gradient-to-r from-primary/20 to-primary/10 text-primary border border-primary/20'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent hover:bg-primary/5"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleGithubClick(project)
                    }}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    {project.title === "Portfolio Personnel" ? "Voir le code" : "GitHub"}
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDemoClick(project)
                    }}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    {project.title.includes("Skinscare") 
                      ? "Tester l'app" 
                      : project.title === "Portfolio Personnel"
                      ? "Vous y êtes !"
                      : "Détails"}
                  </Button>
                </div>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:via-primary/2 group-hover:to-primary/0 transition-all duration-500 -z-10" />
            </div>
          ))}
        </div>

        {/* Section GitHub */}
        <div className="text-center mt-16 p-8 bg-gradient-to-br from-card to-card/80 rounded-2xl border border-border/50">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full">
              <Github className="w-8 h-8 text-primary" />
            </div>
            <div className="text-left">
              <h3 className="text-xl font-bold">Explorez tous mes projets sur GitHub</h3>
              <p className="text-muted-foreground text-sm">Code source, documentation et contributions</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
            <Button
              variant="outline"
              size="lg"
              className="sm:flex-1 max-w-xs mx-auto"
              onClick={() => window.open('https://github.com/JoeSylva', '_blank')}
            >
              <Github className="w-5 h-5 mr-2" />
              Visiter github.com/JoeSylva
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </Button>
            
            <Button
              variant="default"
              size="lg"
              className="sm:flex-1 max-w-xs mx-auto"
              onClick={() => window.open('https://github.com/JoeSylva/mon-portfolio-njs', '_blank')}
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              Code source de ce portfolio
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground mt-6 max-w-2xl mx-auto">
            Chaque projet dispose d'un dépôt dédié avec documentation complète, instructions d'installation et captures d'écran.
          </p>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Intéressé par mon travail ? Discutons de votre projet
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </section>
  )
}