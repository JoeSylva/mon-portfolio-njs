"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Sun, Moon, ChevronDown, User, Sparkles, Briefcase, Code, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"

interface HeaderProps {
  theme: "light" | "dark"
  onThemeToggle: () => void
}

interface StarProps {
  width: number
  height: number
  left: number
  top: number
  opacity: number
}

export default function Header({ theme, onThemeToggle }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [windowHeight, setWindowHeight] = useState(0)
  const [isClient, setIsClient] = useState(false)
  const [stars, setStars] = useState<StarProps[]>([])
  const [particles, setParticles] = useState<Array<{
    width: number
    height: number
    left: number
  }>>([])
  const [menuParticles, setMenuParticles] = useState<Array<{
    width: number
    height: number
    left: number
  }>>([])

  useEffect(() => {
    setIsClient(true)
    setWindowHeight(window.innerHeight)
    
    // Générer les valeurs côté client seulement
    const generatedStars = Array.from({ length: 15 }).map(() => ({
      width: Math.random() * 2 + 1,
      height: Math.random() * 2 + 1,
      left: Math.random() * 100,
      top: Math.random() * 100,
      opacity: Math.random() * 0.8 + 0.2
    }))
    setStars(generatedStars)

    const generatedParticles = Array.from({ length: 20 }).map(() => ({
      width: Math.random() * 30 + 5,
      height: Math.random() * 30 + 5,
      left: Math.random() * 100
    }))
    setParticles(generatedParticles)

    const generatedMenuParticles = Array.from({ length: 8 }).map(() => ({
      width: Math.random() * 20 + 5,
      height: Math.random() * 20 + 5,
      left: Math.random() * 100
    }))
    setMenuParticles(generatedMenuParticles)

    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
      
      // Détection de la section active
      const sections = ["about", "experience", "projects", "skills", "contact"]
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      setActiveSection(current || "")
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { 
      label: "À propos", 
      href: "#about",
      icon: <User className="w-4 h-4" />
    },
    { 
      label: "Expérience", 
      href: "#experience",
      icon: <Briefcase className="w-4 h-4" />
    },
    { 
      label: "Projets", 
      href: "#projects",
      icon: <Code className="w-4 h-4" />
    },
    { 
      label: "Compétences", 
      href: "#skills",
      icon: <Sparkles className="w-4 h-4" />
    },
    { 
      label: "Contact", 
      href: "#contact",
      icon: <Mail className="w-4 h-4" />
    },
  ]

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 overflow-hidden ${
      scrolled 
        ? "bg-[#0a192f] backdrop-blur-xl border-b border-[#112240]/50 shadow-2xl py-2" 
        : "bg-[#0a192f]/95 backdrop-blur-md border-b border-[#112240]/30 py-4"
    }`}>
      {/* Animation de bulles/particules comme EmailJS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Effet de fond bleu nuit avec gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a192f] via-[#0a192f] to-[#112240]" />
        
        {/* Particules/bulles animées */}
        {isClient && windowHeight > 0 && particles.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-br from-blue-400/20 to-cyan-300/10"
            style={{
              width: `${particle.width}px`,
              height: `${particle.height}px`,
              left: `${particle.left}%`,
              top: '100%',
            }}
            animate={{
              y: [-100, -windowHeight - 100],
              x: [0, Math.sin(i) * 40],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: Math.random() * 20 + 15,
              delay: i * 0.5,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
        
        {/* Étoiles/twinkles */}
        {isClient && stars.map((star, i) => (
          <motion.div
            key={`star-${i}`}
            className="absolute rounded-full bg-white"
            style={{
              width: `${star.width}px`,
              height: `${star.height}px`,
              left: `${star.left}%`,
              top: `${star.top}%`,
              opacity: star.opacity
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>

      <nav className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo avec animation */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2"
        >
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#64ffda]/20 to-[#64ffda]/10 border border-[#64ffda]/20 flex items-center justify-center group-hover:from-[#64ffda]/30 group-hover:to-[#64ffda]/20 transition-all backdrop-blur-sm">
                <span className="text-xl font-bold bg-gradient-to-r from-[#64ffda] to-[#64ffda]/70 bg-clip-text text-transparent">
                  JS
                </span>
              </div>
              <div className="absolute -inset-1 rounded-full bg-[#64ffda]/5 blur-sm group-hover:bg-[#64ffda]/10 transition-all"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-white">
                Joe Sylvain
              </span>
              <span className="text-xs text-[#8892b0]">Développeur Full-Stack & Mobile</span>
            </div>
          </Link>
        </motion.div>

        {/* Desktop Navigation avec indicateur actif */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <a
                href={item.href}
                className={`relative px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 group ${
                  activeSection === item.href.replace('#', '')
                    ? "text-[#64ffda] bg-[#64ffda]/10 backdrop-blur-sm"
                    : "text-[#8892b0] hover:text-white hover:bg-white/5 backdrop-blur-sm"
                }`}
              >
                <div className="flex items-center gap-2">
                  {item.icon}
                  {item.label}
                </div>
                
                {/* Indicateur de section active */}
                {activeSection === item.href.replace('#', '') && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-gradient-to-r from-[#64ffda] to-[#64ffda]/50 rounded-full"
                  />
                )}
                
                {/* Effet hover */}
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#64ffda]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Bouton Télécharger CV */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button 
              variant="outline" 
              size="sm"
              className="hidden sm:flex items-center gap-2 border-[#509C8BFF]/20 hover:border-[#509C8BFF]/40 hover:bg-[#509C8BFF]/5 text-[#509C8BFF] hover:text-white backdrop-blur-sm"
              onClick={() => window.open('/cv.pdf', '_blank')}
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-bold">Télécharger CV</span>
            </Button>
          </motion.div>

          {/* Theme Toggle avec animation */}
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onThemeToggle}
              className="relative rounded-full bg-gradient-to-br from-white/5 to-white/2 border border-[#8892b0]/30 hover:border-[#64ffda]30 group backdrop-blur-sm"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5 text-[#8892b0] hover:text-white transition-transform group-hover:rotate-45" />
              ) : (
                <Moon className="w-5 h-5 text-[#8892b0] hover:text-white transition-transform group-hover:rotate-12" />
              )}
              <span className="absolute -inset-1 bg-gradient-to-r from-[#64ffda]/10 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </Button>
          </motion.div>

          {/* Bouton menu mobile */}
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="md:hidden p-2 rounded-lg bg-gradient-to-br from-white/5 to-white/2 border border-[#8892b0]/30 hover:border-[#64ffda]/30 group backdrop-blur-sm"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5 text-[#8892b0] hover:text-white transition-transform group-hover:rotate-90" />
            ) : (
              <Menu className="w-5 h-5 text-[#8892b0] hover:text-white transition-transform group-hover:rotate-180" />
            )}
          </motion.button>
        </div>
      </nav>

      {/* Menu Mobile avec animations */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
          >
            <div className="px-4 pb-6 pt-2 bg-[#0a192f]/95 backdrop-blur-xl border-b border-[#112240]/50">
              {/* Particules dans le menu mobile */}
              {isClient && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  {menuParticles.map((particle, i) => (
                    <motion.div
                      key={`menu-particle-${i}`}
                      className="absolute rounded-full bg-[#64ffda]/10"
                      style={{
                        width: `${particle.width}px`,
                        height: `${particle.height}px`,
                        left: `${particle.left}%`,
                        top: '100%',
                      }}
                      animate={{
                        y: [-50, -200],
                        opacity: [0, 0.2, 0],
                      }}
                      transition={{
                        duration: Math.random() * 10 + 5,
                        delay: i * 0.3,
                        repeat: Infinity,
                      }}
                    />
                  ))}
                </div>
              )}
              
              <div className="relative space-y-1">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all backdrop-blur-sm ${
                      activeSection === item.href.replace('#', '')
                        ? "text-[#64ffda] bg-[#64ffda]/10"
                        : "text-[#8892b0] hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <div className={`p-2 rounded-lg backdrop-blur-sm ${
                      activeSection === item.href.replace('#', '')
                        ? "bg-[#64ffda]/20"
                        : "bg-white/5"
                    }`}>
                      {item.icon}
                    </div>
                    {item.label}
                    {activeSection === item.href.replace('#', '') && (
                      <div className="ml-auto w-2 h-2 rounded-full bg-[#64ffda] animate-pulse" />
                    )}
                  </motion.a>
                ))}
                
                {/* Bouton CV dans le menu mobile */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navItems.length * 0.1 }}
                  className="pt-4 px-4"
                >
                  <Button 
                    className="w-full bg-gradient-to-r from-[#64ffda]/20 to-[#64ffda]/10 hover:from-[#64ffda]/30 hover:to-[#64ffda]/20 text-[#64ffda] hover:text-white border border-[#64ffda]/20 backdrop-blur-sm shadow-lg hover:shadow-xl"
                    onClick={() => {
                      window.open('/cv.pdf', '_blank')
                      setIsMenuOpen(false)
                    }}
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Télécharger mon CV
                  </Button>
                </motion.div>
              </div>
              
              {/* Info contact rapide */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-6 pt-4 border-t border-[#112240]/50"
              >
                <div className="text-center text-xs text-[#8892b0]">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Mail className="w-3 h-3" />
                    <span>syl20.njak@gmail.com</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Phone className="w-3 h-3" />
                    <span>+261 34 89 792 50</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Indicateur de scroll - Rendering conditionnel */}
      {isClient && scrolled && (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#64ffda] via-[#64ffda]/50 to-transparent"
          style={{
            transformOrigin: "left",
            scaleX: window.scrollY / (document.body.scrollHeight - window.innerHeight)
          }}
        />
      )}
    </header>
  )
}