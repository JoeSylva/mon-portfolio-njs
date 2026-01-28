"use client"

import { useState, useEffect } from "react"
import { Heart, Mail, Github, Linkedin, FileText, ArrowUp, Sparkles, Coffee, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

interface Particle {
  id: number
  width: number
  height: number
  left: number
  top: number
  opacity: number
}

interface Star {
  id: number
  width: number
  height: number
  left: number
  top: number
  opacity: number
}

export default function Footer() {
  const [currentYear] = useState(new Date().getFullYear())
  const [isClient, setIsClient] = useState(false)
  const [particles, setParticles] = useState<Particle[]>([])
  const [stars, setStars] = useState<Star[]>([])

  useEffect(() => {
    setIsClient(true)
    
    // Générer les particules uniquement côté client
    const generatedParticles = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      width: Math.random() * 20 + 5,
      height: Math.random() * 20 + 5,
      left: Math.random() * 100,
      top: Math.random() * 100,
      opacity: Math.random() * 0.6 + 0.2
    }))
    
    const generatedStars = Array.from({ length: 10 }).map((_, i) => ({
      id: i + 100, // ID différent pour éviter les conflits
      width: Math.random() * 1.5 + 0.5,
      height: Math.random() * 1.5 + 0.5,
      left: Math.random() * 100,
      top: Math.random() * 100,
      opacity: Math.random() * 0.6 + 0.2
    }))
    
    setParticles(generatedParticles)
    setStars(generatedStars)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navigation = [
    { label: "À propos", href: "#about" },
    { label: "Expérience", href: "#experience" },
    { label: "Projets", href: "#projects" },
    { label: "Compétences", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ]

  const resources = [
    { label: "Télécharger CV", href: "/cv.pdf", icon: FileText, external: true },
    { label: "GitHub", href: "https://github.com/JoeSylva", icon: Github, external: true },
    { label: "LinkedIn", href: "https://linkedin.com/in/njaka-sylvain", icon: Linkedin, external: true },
    { label: "Email", href: "mailto:syl20.njak@gmail.com", icon: Mail, external: true },
  ]

  const contactInfo = [
    { icon: Mail, text: "syl20.njak@gmail.com", href: "mailto:syl20.njak@gmail.com" },
    { icon: Phone, text: "+261 34 89 792 50", href: "tel:+261348979250" },
    { icon: MapPin, text: "Antananarivo, Madagascar", href: "https://maps.google.com/?q=Antananarivo+Madagascar" },
  ]

  const socialLinks = [
    { 
      icon: Github, 
      href: "https://github.com/JoeSylva", 
      label: "GitHub",
      username: "@JoeSylva"
    },
    { 
      icon: Linkedin, 
      href: "https://linkedin.com/in/njaka-sylvain", 
      label: "LinkedIn",
      username: "njaka-sylvain"
    },
    { 
      icon: Mail, 
      href: "mailto:syl20.njak@gmail.com", 
      label: "Email",
      username: "syl20.njak@gmail.com"
    },
  ]

  return (
    <footer className="relative bg-gradient-to-b from-[#0a192f] via-[#0a192f] to-[#112240] border-t border-[#112240]/50">
      {/* Animation de fond comme le header */}
      {isClient && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Effet de fond bleu nuit avec gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a192f] via-[#0a192f] to-[#112240]" />
          
          {/* Particules/bulles animées */}
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute rounded-full bg-gradient-to-br from-blue-400/15 to-cyan-300/10"
              style={{
                width: `${particle.width}px`,
                height: `${particle.height}px`,
                left: `${particle.left}%`,
                top: `${particle.top}%`,
              }}
              animate={{
                y: [0, -50, 0],
                x: [0, Math.sin(particle.id) * 20, 0],
                opacity: [0, particle.opacity, 0],
              }}
              transition={{
                duration: Math.random() * 15 + 10,
                delay: particle.id * 0.3,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
          
          {/* Étoiles/twinkles */}
          {stars.map((star) => (
            <motion.div
              key={star.id}
              className="absolute rounded-full bg-white"
              style={{
                width: `${star.width}px`,
                height: `${star.height}px`,
                left: `${star.left}%`,
                top: `${star.top}%`,
                opacity: star.opacity
              }}
              animate={{
                opacity: [0.1, 0.5, 0.1],
                scale: [1, 1.3, 1]
              }}
              transition={{
                duration: Math.random() * 2 + 1,
                repeat: Infinity,
                delay: star.id * 0.2,
              }}
            />
          ))}
          
          {/* Lignes de fond discrètes - pas de Math.random() ici */}
          <div className="absolute inset-0 opacity-5">
            {[20, 40, 60, 80, 100].map((top, i) => (
              <div
                key={`line-${i}`}
                className="absolute w-full h-px bg-gradient-to-r from-transparent via-blue-300/30 to-transparent"
                style={{ top: `${top}%` }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Bouton retour en haut */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-gradient-to-br from-[#509C8BFF] to-[#509C8BFF]/70 text-white shadow-lg hover:shadow-xl transition-all group backdrop-blur-sm border border-[#509C8BFF]/30"
        aria-label="Retour en haut"
      >
        <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#509C8BFF]/20 to-transparent animate-ping opacity-75" />
      </motion.button>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8 mb-12">
          {/* Colonne Logo & Description */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#64ffda]/20 to-[#64ffda]/10 border border-[#64ffda]/20 flex items-center justify-center backdrop-blur-sm">
                  <span className="text-2xl font-bold bg-gradient-to-r from-[#64ffda] to-[#64ffda]/70 bg-clip-text text-transparent">
                    JS
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    RANDRIANAHARINJAKA Joe Sylvain
                  </h3>
                  <p className="text-sm text-[#8892b0]">Développeur Full-Stack & Mobile</p>
                </div>
              </div>
              
              <p className="text-[#8892b0] max-w-md">
                Passionné par la création d'applications web et mobiles modernes avec les dernières technologies.
                Spécialisé en développement Full-Stack avec expertise en React, Next.js, Nest.js, Laravel et Flutter.
              </p>
              
              {/* Informations de contact */}
              <div className="space-y-2">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={index}
                    href={info.href}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-sm text-[#8892b0] hover:text-white transition-colors group"
                  >
                    <info.icon className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:text-[#64ffda]" />
                    <span>{info.text}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-bold text-lg mb-4 text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#64ffda]" />
              Navigation
            </h4>
            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[#8892b0] hover:text-white transition-colors group flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#64ffda]/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Liens sociaux */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-bold text-lg mb-4 text-white flex items-center gap-2">
              <Coffee className="w-4 h-4 text-[#64ffda]" />
              Connectez-vous
            </h4>
            <div className="space-y-3">
              {socialLinks.map((link) => {
                const Icon = link.icon
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-br from-white/5 to-white/2 border border-[#112240]/50 hover:border-[#64ffda]/30 group transition-all backdrop-blur-sm"
                  >
                    <div className="p-2 rounded-lg bg-gradient-to-br from-[#64ffda]/10 to-[#64ffda]/5 group-hover:from-[#64ffda]/20 group-hover:to-[#64ffda]/10 transition-colors">
                      <Icon className="w-5 h-5 text-[#8892b0] group-hover:text-[#64ffda] transition-colors" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-white">{link.label}</div>
                      <div className="text-xs text-[#8892b0] group-hover:text-[#64ffda]/70 transition-colors">
                        {link.username}
                      </div>
                    </div>
                  </motion.a>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Séparateur */}
        <div className="relative h-px w-full bg-gradient-to-r from-transparent via-[#112240] to-transparent mb-8">
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 px-4">
            <div className="w-12 h-12 rounded-full bg-[#0a192f] flex items-center justify-center border border-[#112240] backdrop-blur-sm">
              <Heart className="w-5 h-5 text-[#64ffda] fill-[#64ffda]/20" />
            </div>
          </div>
        </div>

        {/* Bas du footer - MODIFIÉ */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Boutons d'action - maintenant en premier sur mobile, à gauche sur desktop */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 order-2 md:order-1"
          >
            <Button 
              variant="outline" 
              size="sm"
              className="border-[#509C8BFF]/20 hover:border-[#509C8BFF]/40 hover:bg-[#509C8BFF]/5 text-[#509C8BFF] hover:text-white backdrop-blur-sm"
              onClick={() => window.open('/cv.pdf', '_blank')}
            >
              <FileText className="w-4 h-4 mr-2" />
              Télécharger CV
            </Button>
            
            <Button 
              size="sm"
              className="bg-gradient-to-r from-[#509C8BFF] to-[#509C8BFF]/70 hover:from-[#509C8BFF] hover:to-[#509C8BFF] text-white backdrop-blur-sm"
              onClick={() => window.location.href = '#contact'}
            >
              <Mail className="w-4 h-4 mr-2" />
              Me contacter
            </Button>
          </motion.div>

          {/* Copyright - maintenant au centre et en bas */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center order-1 md:order-2 w-full md:w-auto mt-6 md:mt-0 md:absolute md:left-1/2 md:transform md:-translate-x-1/2 md:bottom-6"
          >
            <p className="text-[#8892b0] text-sm">
              © {currentYear} Joe Sylvain RANDRIANAHARINJAKA. Tous droits réservés.
            </p>
            <p className="text-xs text-[#8892b0]/70 mt-1">
              Conçu et développé avec ❤️ à Madagascar
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}