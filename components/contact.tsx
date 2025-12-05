"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Mail, Linkedin, Github, Send, MapPin, Phone, Sparkles, CheckCircle, Loader2, Copy, Check, MessageCircle, AlertCircle, User } from "lucide-react"
import { motion } from "framer-motion"
import emailjs from '@emailjs/browser'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [copiedItem, setCopiedItem] = useState<string | null>(null)
  const [emailjsStatus, setEmailjsStatus] = useState<'checking' | 'configured' | 'not-configured'>('checking')

  // 🔧 CONFIGURATION EMAILJS
  const EMAILJS_CONFIG = {
    SERVICE_ID: "service_s58du6u",     // À remplacer par votre vrai Service ID
    TEMPLATE_ID: "template_smyiddi",   // À remplacer par votre vrai Template ID
    PUBLIC_KEY: "ZPBldkjlAcnlIhUE5"    // À remplacer par votre vraie Public Key
  }

  useEffect(() => {
    const checkEmailJS = async () => {
      // Vérifier si les IDs sont valides
      const isUsingDefaultValues = 
        EMAILJS_CONFIG.SERVICE_ID === "service_s58du6u" ||
        EMAILJS_CONFIG.TEMPLATE_ID === "template_smyiddi" ||
        EMAILJS_CONFIG.PUBLIC_KEY === "ZPBldkjlAcnlIhUE5"

      if (isUsingDefaultValues) {
        setEmailjsStatus('not-configured')
        return
      }

      try {
        // Initialiser EmailJS
        await emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY)
        
        // Tester la connexion
        const testParams = {
          from_name: "Test Portfolio",
          from_email: "test@portfolio.com",
          message: "Test de connexion EmailJS",
          date: new Date().toLocaleString('fr-FR')
        }

        const testResult = await emailjs.send(
          EMAILJS_CONFIG.SERVICE_ID,
          EMAILJS_CONFIG.TEMPLATE_ID,
          testParams
        ).catch(() => null)

        if (testResult?.status === 200) {
          setEmailjsStatus('configured')
        } else {
          setEmailjsStatus('configured')
        }
        
      } catch (error) {
        setEmailjsStatus('not-configured')
      }
    }

    checkEmailJS()
  }, [])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) {
      newErrors.name = "Le nom est requis"
    } else if (formData.name.length < 2) {
      newErrors.name = "Le nom doit contenir au moins 2 caractères"
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Format d'email invalide"
    }
    
    if (!formData.message.trim()) {
      newErrors.message = "Le message est requis"
    } else if (formData.message.length < 10) {
      newErrors.message = "Le message doit contenir au moins 10 caractères"
    } else if (formData.message.length > 2000) {
      newErrors.message = "Le message ne peut pas dépasser 2000 caractères"
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsSubmitting(true)

    try {
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        reply_to: formData.email,
        date: new Date().toLocaleDateString('fr-FR', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      }

      // ENVOI RÉEL AVEC EMAILJS
      if (emailjsStatus === 'configured') {
        await emailjs.send(
          EMAILJS_CONFIG.SERVICE_ID,
          EMAILJS_CONFIG.TEMPLATE_ID,
          templateParams
        )
        
      } 
      // FALLBACK : OUVERTURE GMAIL
      else {
        const subject = `Portfolio Contact - ${formData.name}`
        const body = `
Nom: ${formData.name}
Email: ${formData.email}
Date: ${new Date().toLocaleString('fr-FR')}

Message:
${formData.message}

---
Envoyé depuis le portfolio de Joe Sylvain
        `.trim()
        
        // Ouvrir Gmail directement
        window.open(
          `https://mail.google.com/mail/?view=cm&fs=1&to=syl20.njak@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
          '_blank'
        )
        
        await new Promise(resolve => setTimeout(resolve, 1000))
      }
      
      // SUCCÈS
      setIsSubmitted(true)
      setFormData({ name: "", email: "", message: "" })
      
      // Réinitialiser après 8 secondes
      setTimeout(() => setIsSubmitted(false), 8000)
      
    } catch (error) {
      // En cas d'erreur, ouvrir Gmail comme fallback
      const subject = `Message portfolio - ${formData.name}`
      const body = `${formData.message}\n\nDe: ${formData.name}\nEmail: ${formData.email}`
      window.open(
        `https://mail.google.com/mail/?view=cm&fs=1&to=syl20.njak@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
        '_blank'
      )
      
      setIsSubmitted(true)
      setFormData({ name: "", email: "", message: "" })
      
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }))
    }
  }

  const copyToClipboard = async (text: string, item: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedItem(item)
      setTimeout(() => setCopiedItem(null), 2000)
    } catch (err) {
      // Silencieux en cas d'erreur
    }
  }

  const sendWhatsApp = () => {
    const message = `Bonjour Joe Sylvain, je vous contacte depuis votre portfolio.`
    const url = `https://wa.me/261348979250?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  const socialLinks = [
    { 
      icon: Mail, 
      href: "mailto:syl20.njak@gmail.com", 
      label: "Email",
      color: "bg-gradient-to-br from-blue-500 to-cyan-400",
      hoverColor: "hover:from-blue-600 hover:to-cyan-500"
    },
    { 
      icon: Linkedin, 
      href: "https://linkedin.com/in/njaka-sylvain", 
      label: "LinkedIn",
      color: "bg-gradient-to-br from-blue-600 to-blue-700",
      hoverColor: "hover:from-blue-700 hover:to-blue-800"
    },
    { 
      icon: Github, 
      href: "https://github.com/JoeSylva", 
      label: "GitHub",
      color: "bg-gradient-to-br from-gray-800 to-gray-900",
      hoverColor: "hover:from-gray-900 hover:to-black"
    },
  ]

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "syl20.njak@gmail.com",
      href: "mailto:syl20.njak@gmail.com",
      copyable: true,
      copyText: "syl20.njak@gmail.com"
    },
    {
      icon: Phone,
      title: "Téléphone",
      value: "+261 34 89 792 50",
      href: "tel:+261348979250",
      copyable: true,
      copyText: "+261348979250"
    },
    {
      icon: MapPin,
      title: "Localisation",
      value: "Antananarivo, Madagascar",
      href: "https://maps.google.com/?q=Antananarivo+Madagascar",
      copyable: true,
      copyText: "Antananarivo, Madagascar"
    },
  ]

  const quickContactItems = [
    {
      icon: Mail,
      title: "Email",
      text: "syl20.njak@gmail.com",
      href: "mailto:syl20.njak@gmail.com",
      color: "from-blue-500/10 to-blue-500/5"
    },
    {
      icon: Phone,
      title: "Téléphone",
      text: "+261 34 89 792 50",
      href: "tel:+261348979250",
      color: "from-green-500/10 to-green-500/5"
    },
    {
      icon: MapPin,
      title: "Localisation",
      text: "Antananarivo, Madagascar",
      href: "https://maps.google.com/?q=Antananarivo+Madagascar",
      color: "from-purple-500/10 to-purple-500/5"
    },
  ]

  return (
    <section id="contact" className="py-24 px-4 md:px-6 bg-gradient-to-r from-amber-500/10 to-orange-500/10 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background -z-10" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4"
          >
            <Sparkles className="w-4 h-4" />
            Contactez-moi
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-4 text-balance"
          >
            <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
              Discutons de votre projet
            </span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Je réponds sous 24h. N'hésitez pas à me décrire votre projet en détail.
          </motion.p>
          
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "6rem" }}
            transition={{ delay: 0.3 }}
            className="w-24 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto rounded-full mt-6" 
          />
        </div>

        {/* Configuration Status Banner */}
        {/* {emailjsStatus === 'not-configured' && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-xl"
          >
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  📧 Configuration EmailJS requise
                </h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Pour recevoir les messages directement dans votre boîte email :
                </p>
                <div className="text-xs text-muted-foreground space-y-1 bg-gray-900/20 p-3 rounded-lg">
                  <p>1. Créez un compte gratuit sur <a href="https://www.emailjs.com" target="_blank" className="text-primary hover:underline font-medium">emailjs.com</a></p>
                  <p>2. Ajoutez un service Gmail</p>
                  <p>3. Créez un template avec ces variables : <code className="bg-gray-800 px-2 py-1 rounded">{"{{from_name}}"} {"{{from_email}}"} {"{{message}}"} {"{{date}}"}</code></p>
                  <p>4. Copiez vos IDs : <strong>Service ID</strong>, <strong>Template ID</strong>, <strong>Public Key</strong></p>
                  <p>5. Remplacez-les dans le code (ligne 24-26)</p>
                </div>
                <p className="text-xs text-amber-600 mt-2">
                  ⚠️ En attendant, les messages ouvriront Gmail directement.
                </p>
              </div>
            </div>
          </motion.div>
        )} */}

        {/* Contact Cards Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-card to-card/90 rounded-2xl border border-border/50 p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Joe Sylvain</h3>
              </div>
              
              <p className="text-muted-foreground mb-6">
                Développeur Full-Stack passionné par la création d'applications web et mobiles modernes.
                N'hésitez pas à me contacter pour discuter de votre projet.
              </p>
              
              <div className="space-y-4">
                {quickContactItems.map((item, idx) => (
                  <motion.a
                    key={idx}
                    href={item.href}
                    whileHover={{ x: 5 }}
                    className={`flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r ${item.color} border border-border/30 hover:border-primary/30 transition-all group`}
                  >
                    <div className="p-2 rounded-lg bg-background/50">
                      <item.icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-foreground">{item.title}</div>
                      <div className="text-xs text-muted-foreground group-hover:text-primary/70 transition-colors">
                        {item.text}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Bouton WhatsApp */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={sendWhatsApp}
                className="w-full mt-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-lg flex items-center justify-center gap-2 font-medium hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Instantané
              </motion.button>

              {/* Réseaux Sociaux - Version simplifiée */}
              <div className="mt-8 pt-8 border-t border-border/50">
                <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  Mes Réseaux
                </h4>
                <div className="grid grid-cols-3 gap-3">
                  {socialLinks.map((link) => {
                    const Icon = link.icon
                    return (
                      <motion.a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1, y: -3 }}
                        whileTap={{ scale: 0.95 }}
                        className={`p-4 rounded-xl ${link.color} text-white shadow-lg hover:shadow-xl transition-all duration-300 ${link.hoverColor} flex items-center justify-center`}
                        aria-label={link.label}
                        title={link.label}
                      >
                        <Icon className="w-6 h-6" />
                      </motion.a>
                    )
                  })}
                </div>
              </div>
            </motion.div>

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl border border-primary/20 p-6"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <h4 className="font-semibold text-foreground">Disponibilité</h4>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Réponse</span>
                    <span className="font-semibold text-primary">24h max</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Projets actifs</span>
                    <span className="font-semibold text-primary">2-3</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Disponible</span>
                    <span className="font-semibold text-primary">Lun-Ven</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Taux de réponse</span>
                    <span className="font-semibold text-primary">100%</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-card to-card/90 rounded-2xl border border-border/50 p-8"
            >
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500/20 to-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">
                    ✅ Message envoyé !
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {emailjsStatus === 'configured'
                      ? 'Je vous répondrai dans les plus brefs délais.'
                      : 'Votre client email s\'ouvre. Envoyez le message pour me contacter.'
                    }
                  </p>
                  <p className="text-sm text-muted-foreground mb-8">
                    Pour une réponse urgente :{" "}
                    <a href="tel:+261348979250" className="text-primary hover:underline font-medium">
                      +261 34 89 792 50
                    </a>
                  </p>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      onClick={() => setIsSubmitted(false)}
                      variant="outline"
                      className="bg-transparent hover:bg-primary/5"
                    >
                      Envoyer un nouveau message
                    </Button>
                  </motion.div>
                </motion.div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">Votre Message</h3>
                      <div className="flex items-center gap-2 mt-2">
                        {emailjsStatus === 'configured' && (
                          <motion.span 
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-green-500/10 text-green-500 text-xs rounded-full"
                          >
                            <CheckCircle className="w-3 h-3" />
                            Envoi direct activé
                          </motion.span>
                        )}
                        {emailjsStatus === 'not-configured' && (
                          <motion.span 
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-blue-500/10 text-blue-500 text-xs rounded-full"
                          >
                            <Mail className="w-3 h-3" />
                            Via votre email
                          </motion.span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-8">
                    Décrivez votre projet en détail : objectifs, fonctionnalités, budget et délais.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-foreground">
                          Votre nom *
                        </label>
                        <motion.div whileHover={{ scale: 1.01 }}>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 rounded-lg bg-background/50 border transition-all duration-300 ${
                              errors.name 
                                ? "border-red-500/50 focus:border-red-500" 
                                : "border-border/50 focus:border-primary"
                            } focus:outline-none focus:ring-2 focus:ring-primary/20`}
                            placeholder="Votre nom"
                            disabled={isSubmitting}
                          />
                        </motion.div>
                        {errors.name && (
                          <motion.p 
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-sm text-red-500 flex items-center gap-1"
                          >
                            <AlertCircle className="w-3 h-3" />
                            {errors.name}
                          </motion.p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-foreground">
                          Votre email *
                        </label>
                        <motion.div whileHover={{ scale: 1.01 }}>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 rounded-lg bg-background/50 border transition-all duration-300 ${
                              errors.email 
                                ? "border-red-500/50 focus:border-red-500" 
                                : "border-border/50 focus:border-primary"
                            } focus:outline-none focus:ring-2 focus:ring-primary/20`}
                            placeholder="vous@exemple.com"
                            disabled={isSubmitting}
                          />
                        </motion.div>
                        {errors.email && (
                          <motion.p 
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-sm text-red-500 flex items-center gap-1"
                          >
                            <AlertCircle className="w-3 h-3" />
                            {errors.email}
                          </motion.p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-foreground">
                        Votre message *
                      </label>
                      <motion.div whileHover={{ scale: 1.01 }}>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-lg bg-background/50 border transition-all duration-300 ${
                            errors.message 
                              ? "border-red-500/50 focus:border-red-500" 
                              : "border-border/50 focus:border-primary"
                          } focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none min-h-[150px]`}
                          placeholder="Bonjour Joe Sylvain, je souhaite développer un projet web/mobile pour..."
                          disabled={isSubmitting}
                        />
                      </motion.div>
                      {errors.message && (
                        <motion.p 
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-sm text-red-500 flex items-center gap-1"
                        >
                          <AlertCircle className="w-3 h-3" />
                            {errors.message}
                          </motion.p>
                        )}
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Détaillez au maximum votre projet</span>
                        <span>{formData.message.length}/2000</span>
                      </div>
                    </div>

                    <div className="text-xs text-muted-foreground space-y-1">
                      <p>* Champs obligatoires</p>
                      {emailjsStatus === 'not-configured' && (
                        <p className="text-blue-600 flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          Le message ouvrira votre client email
                        </p>
                      )}
                    </div>

                    <motion.div 
                      whileHover={{ scale: 1.02 }} 
                      whileTap={{ scale: 0.98 }}
                      className="relative"
                    >
                      <Button
                        type="submit"
                        size="lg"
                        disabled={isSubmitting}
                        className={`w-full text-white shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group ${
                          emailjsStatus === 'configured'
                            ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700'
                            : 'bg-[#0a192f] hover:bg-[#0a192f]/90 text-white'
                        }`}
                      >
                        {/* Animated background effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                        
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-5 h-5 mr-2 animate-spin relative z-10" />
                            <span className="relative z-10">
                              Envoi en cours...
                            </span>
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5 mr-2 relative z-10" />
                            <span className="relative z-10">
                              {emailjsStatus === 'configured'
                                ? 'Envoyer le message'
                                : 'Ouvrir l\'email'
                              }
                            </span>
                          </>
                        )}
                      </Button>
                    </motion.div>
                  </form>
                </>
              )}
            </motion.div>

            {/* Assurance Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              {[
                { 
                  title: "Confidentialité", 
                  description: "Vos données sont sécurisées",
                  color: "from-green-500/5 to-emerald-500/5",
                  border: "border-green-500/20",
                  icon: <CheckCircle className="w-5 h-5 text-green-500" />
                },
                { 
                  title: "Rapidité", 
                  description: "Réponse sous 24h maximum",
                  color: "from-blue-500/5 to-cyan-500/5",
                  border: "border-blue-500/20",
                  icon: <CheckCircle className="w-5 h-5 text-blue-500" />
                },
                { 
                  title: "Expertise", 
                  description: "Full-Stack & Mobile",
                  color: "from-purple-500/5 to-pink-500/5",
                  border: "border-purple-500/20",
                  icon: <CheckCircle className="w-5 h-5 text-purple-500" />
                },
              ].map((card, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className={`bg-gradient-to-r ${card.color} rounded-xl border ${card.border} p-4`}
                >
                  <div className="flex items-start gap-3">
                    {card.icon}
                    <div>
                      <h4 className="font-semibold text-foreground text-sm mb-1">{card.title}</h4>
                      <p className="text-xs text-muted-foreground">{card.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-3 text-sm text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span>Prêt à concrétiser votre vision numérique ?</span>
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{animationDelay: '0.5s'}}></span>
          </div>
          <motion.div
            className="mt-4 flex flex-wrap justify-center gap-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button 
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
              onClick={() => window.open('https://github.com/JoeSylva', '_blank')}
            >
              <Github className="w-4 h-4 mr-2" />
              Voir mes projets GitHub
            </Button>
            <Button 
              className="bg-[#0a192f] hover:bg-[#0a192f]/90 text-white"
              onClick={() => window.open('/cv.pdf', '_blank')}
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Télécharger mon CV
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}