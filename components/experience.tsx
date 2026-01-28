"use client"

import { useState } from "react"
import { Briefcase, Calendar, MapPin, ChevronDown, ChevronUp, Clock } from "lucide-react"

export default function Experience() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0)

  const experiences = [
    {
      title: "Développeur Full-Stack",
      company: "Skinscare, Antananarivo",
      period: "Août 2025 - présent",
      duration: "En cours",
      description: "Réalisation d'une plateforme de gestion de Salon, gérer les réservations des cires par centre (Épilation, Soins, Massage), la caisse, les employés et congés, et les produits pour les cires.",
      detailedDescription: [
        "Conception et réalisation d'une plateforme de gestion de Salon complète",
        "Gestion des informations des salons et validation des informations clients",
        "Réservation en ligne et suivi des prestations pour les clients",
        "Planification et suivi des services (soins, épilations, massages, rendez-vous, durée, tarifs)",
        "Suivi des ventes et approvisionnement des produits de soins",
        "Gestion des transactions journalières, mensuelles et annuelles avec suivi des recettes",
        "Intégration de l'impression de reçu pour le client",
        "Suivi du personnel, gestion des rôles et affectations aux prestations",
        "Gestion des absences et congés des employés avec impact sur le planning"
      ],
      tags: ["NestJS", "Next.js", "TypeScript", "ReactJS", "PostgreSQL", "TailwindCSS","Shadcn/UI", "API REST"],
      location: "Antananarivo",
      type: "Consultant"
    },
    {
      title: "Développeur Full-Stack",
      company: "EDBM (Economic Development Board of Madagascar)",
      period: "Mars - Juillet 2025",
      duration: "5 mois",
      description: "Création d'une plateforme nommée MadaZef pour effectuer en ligne toutes les démarches nécessaires d'obtention du statut de zone ou d'entreprise franche et d'une plateforme de gestion du cycle de vie du parc matériel pour le traçage des matériels.",
      detailedDescription: [
        "Développement de la plateforme MadaZef permettant aux entreprises d'effectuer en ligne toutes les démarches pour obtenir le statut de zone ou d'entreprise franche",
        "Conception et réalisation d'une plateforme de gestion du cycle de vie du parc matériel pour le traçage des matériels",
        "Technologies MadaZef : ReactJS (NextJS), PostgreSQL, API REST, Spring Boot",
        "Technologies gestion parc matériel : ReactJS (NextJS), MySQL, API REST, Laravel"
      ],
      tags: ["Next.js", "TypeScript", "TailwindCSS", "Shadcn/UI", "PostgreSQL", "React", "Laravel", "MySQL","Spring Boot"],
      location: "Antaninarenina, Antananarivo",
      type: "Stage"
    },
    {
      title: "Développeur Mobile/Windows",
      company: "SMMEC (Société Malagasy Mutualiste d'Epargne et de Crédit)",
      period: "Juillet - Décembre 2022",
      duration: "6 mois",
      description: "Développement d'applications multiplateforme nommées 'Sygefi' pour la saisie de caisse.",
      detailedDescription: [
        "Conception et réalisation d'une application multiplateforme 'Sygefi' pour la gestion des transactions journalières au niveau des caisses de services",
        "Intégration de l'impression automatique des tickets de caisse",
        "Architecture client-serveur avec synchronisation des données",
        "Interface utilisateur intuitive adaptée aux besoins des caissiers"
      ],
      tags: ["Flutter", "Laravel", "MySQL", "SQLite", "API REST"],
      location: "Ampasanimalo, Antananarivo",
      type: "Stage"
    },
    {
      title: "Développeur Web",
      company: "D.S.I du Ministère de l'Intérieur et de la Décentralisation",
      period: "Décembre 2019 - Février 2020",
      duration: "3 mois",
      description: "Premiers pas dans le développement professionnel, pour la conception et réalisation d'une application web de gestion des acquisitions, des opérations, applications et l'historisation des mouvements des patrimoines.",
      detailedDescription: [
        "Conception et réalisation d'une application web complète de gestion patrimoniale",
        "Gestion des acquisitions et opérations sur le patrimoine",
        "Historisation complète des mouvements des patrimoines",
        "Interface administrative pour la gestion des applications et des utilisateurs",
        "Première expérience professionnelle dans le développement web"
      ],
      tags: ["PHP", "Laravel", "MySQL", "JavaScript", "Bootstrap"],
      location: "Tsimbazaza, Antananarivo",
      type: "Stage"
    },
    {
      title: "Auditeur et Superviseur de Systèmes, Applications et réseau",
      company: "O.N.G AIM(Action Inter coopération Madagascar)",
      period: "Décembre 2018 - Février 2019",
      duration: "3 mois",
      description: "Mise en place d'un outil de supervision pour surveiller le réseau, les systèmes d'exploitation et les applications.",
      detailedDescription: [
        "Mise en place d'un outil de supervision Nagios pour la surveillance complète de l'infrastructure",
        "Surveillance du réseau, des systèmes d'exploitation et des applications critiques",
        "Configuration des alertes et notifications en cas d'incidents",
        //"Documentation des procédures de supervision et de maintenance",
        //"Formation des équipes techniques à l'utilisation de l'outil"
      ],
      tags: ["Nagios", "Linux", "Réseau", "Systèmes", "Monitoring"],
      location: "Soanierana, Antananarivo",
      type: "Stage"
    },
  ]

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index)
  }

  const calculateDuration = (period: string) => {
    if (period.includes("présent")) return "En cours"
    
    const dates = period.split(" - ")
    if (dates.length === 2) {
      const start = dates[0].trim()
      const end = dates[1].trim()
      
      if (end.includes("présent")) return "En cours"
      
      // Calcul simple basé sur les mois
      const monthMap: {[key: string]: number} = {
        "Janvier": 1, "Février": 2, "Mars": 3, "Avril": 4, "Mai": 5, "Juin": 6,
        "Juillet": 7, "Août": 8, "Septembre": 9, "Octobre": 10, "Novembre": 11, "Décembre": 12
      }
      
      const startParts = start.split(" ")
      const endParts = end.split(" ")
      
      if (startParts.length >= 1 && endParts.length >= 1) {
        const startMonth = monthMap[startParts[0]]
        const endMonth = monthMap[endParts[0]]
        
        if (startMonth && endMonth) {
          const diff = endMonth >= startMonth ? endMonth - startMonth : 12 - startMonth + endMonth
          return `${diff} mois`
        }
      }
    }
    
    return "Non spécifié"
  }

  return (
    <section id="experience" className="py-20 md:py-32 px-4 md:px-6 bg-gradient-to-r from-amber-500/10 to-orange-500/10 to-card/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            Mon parcours professionnel
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Découvrez mon évolution à travers ces différentes expériences qui ont façonné mon expertise
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto rounded-full mt-6"></div>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary/20 to-primary/10 hidden md:block"></div>

          <div className="space-y-8 md:space-y-12">
            {experiences.map((exp, idx) => (
              <div 
                key={idx} 
                className={`relative transition-all duration-500 ${
                  idx % 2 === 0 ? "md:pr-[calc(50%+2rem)]" : "md:pl-[calc(50%+2rem)]"
                }`}
              >
                {/* Timeline dot */}
                <div className={`absolute left-6 md:left-1/2 transform md:-translate-x-1/2 z-10
                  w-4 h-4 rounded-full border-4 border-background 
                  ${expandedIndex === idx ? "bg-primary scale-125" : "bg-primary/70"} 
                  transition-all duration-300`}>
                  <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping"></div>
                </div>

                {/* Experience card */}
                <div 
                  className={`relative bg-gradient-to-br from-card to-muted/10 rounded-2xl border border-border/50 
                  p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 
                  ${expandedIndex === idx ? "scale-[1.02] border-primary/30 shadow-2xl" : ""}
                  cursor-pointer group`}
                  onClick={() => toggleExpand(idx)}
                >
                  {/* Card header */}
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                          <Briefcase className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-foreground">{exp.title}</h3>
                          <p className="text-primary font-semibold text-lg">{exp.company}</p>
                        </div>
                      </div>

                      {/* Metadata */}
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{exp.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{exp.location}</span>
                        </div>
                        {exp.type && (
                          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                            {exp.type}
                          </span>
                        )}
                      </div>
                    </div>

                    <button className="self-start p-2 rounded-lg hover:bg-muted transition-colors">
                      {expandedIndex === idx ? (
                        <ChevronUp className="w-5 h-5 text-primary" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
                      )}
                    </button>
                  </div>

                  {/* Expandable content */}
                  <div 
                    className={`overflow-hidden transition-all duration-500 ${
                      expandedIndex === idx ? "max-h-[2000px] opacity-100 mt-6" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="pt-6 border-t border-border/50">
                      {/* Detailed description */}
                      {exp.detailedDescription && (
                        <div className="mb-6">
                          <h4 className="font-semibold text-foreground mb-3">Missions principales</h4>
                          <ul className="space-y-2">
                            {exp.detailedDescription.map((item, itemIdx) => (
                              <li key={itemIdx} className="flex items-start gap-2">
                                <span className="text-primary mt-1.5">•</span>
                                <span className="text-muted-foreground leading-relaxed">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Technologies */}
                      <div>
                        <h4 className="font-semibold text-foreground mb-3">Technologies & Outils</h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.tags.map((tag, tagIdx) => (
                            <span 
                              key={tagIdx}
                              className={`px-3 py-2 rounded-lg text-sm font-medium border transition-colors
                                ${tagIdx === 0 ? 'bg-primary/20 text-primary border-primary/30' : 
                                  tagIdx === 1 ? 'bg-primary/20 text-primary border-primary/30' :
                                  'bg-muted/50 text-muted-foreground border-border/50'}
                                hover:scale-105 transition-transform`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between mt-8 pt-6 border-t border-border/50">
                        <div className="text-xs text-muted-foreground">
                          {idx === 0 ? "🚀 Expérience actuelle" : `📋 Expérience #${experiences.length - idx}`}
                        </div>
                        {/* <div className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>Durée: {calculateDuration(exp.period)}</span>
                        </div> */}
                      </div>
                    </div>
                  </div>

                  {/* Preview for collapsed state */}
                  <div 
                    className={`transition-all duration-300 ${
                      expandedIndex === idx ? "opacity-0 max-h-0" : "opacity-100 max-h-24"
                    }`}
                  >
                    <p className="text-muted-foreground line-clamp-3 mt-4">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {exp.tags.slice(0, 4).map((tag, tagIdx) => (
                        <span 
                          key={tagIdx}
                          className={`px-2 py-1 rounded text-xs font-medium
                            ${tagIdx === 0 ? 'bg-primary/10 text-primary' : 
                              tagIdx === 1 ? 'bg-primary/10 text-primary' : 
                              'bg-muted text-muted-foreground'}`}
                        >
                          {tag}
                        </span>
                      ))}
                      {exp.tags.length > 4 && (
                        <span className="px-2 py-1 bg-muted text-muted-foreground rounded text-xs">
                          +{exp.tags.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Timeline connector for mobile */}
                {idx < experiences.length - 1 && (
                  <div className="absolute left-8 top-full w-1 h-8 bg-gradient-to-b from-primary/20 to-transparent md:hidden"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-card/50 rounded-2xl p-6 text-center border border-border/50 hover:scale-105 transition-transform">
            <div className="text-3xl font-bold text-primary mb-2">{experiences.length}</div>
            <div className="text-sm text-muted-foreground">Expériences</div>
          </div>
          <div className="bg-card/50 rounded-2xl p-6 text-center border border-border/50 hover:scale-105 transition-transform">
            <div className="text-3xl font-bold text-primary mb-2">3+</div>
            <div className="text-sm text-muted-foreground">Années d'expérience</div>
          </div>
          <div className="bg-card/50 rounded-2xl p-6 text-center border border-border/50 hover:scale-105 transition-transform">
            <div className="text-3xl font-bold text-primary mb-2"> 15+
              {/* {experiences.reduce((acc, exp) => acc + exp.tags.length, 0)} */}
            </div>
            <div className="text-sm text-muted-foreground">Technologies maîtrisées</div>
          </div>
          <div className="bg-card/50 rounded-2xl p-6 text-center border border-border/50 hover:scale-105 transition-transform">
            <div className="text-3xl font-bold text-primary mb-2">5+</div>
            <div className="text-sm text-muted-foreground">Projets majeurs</div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p className="inline-flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary inline-block"></span>
            Cliquez sur une carte pour voir les détails complets
          </p>
        </div>
      </div>
    </section>
  )
}