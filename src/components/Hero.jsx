import { motion } from 'framer-motion'
import { Sparkles, ArrowDown } from 'lucide-react'
import './Hero.css'

function Hero() {
  return (
    <motion.section 
      className="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="hero-content">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="hero-badge"
        >
          <Sparkles size={20} aria-hidden="true" />
          <span>Défi AJIR - Nuit de l'Info 2025</span>
        </motion.div>

        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Oh les beaux boutons
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          Transformez votre engagement passif en actions concrètes.
          <br />
          Rejoignez une communauté qui fait la différence ! 🌍
        </motion.p>

        <motion.div
          className="hero-cta"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <button 
            className="btn-primary"
            onClick={() => document.getElementById('actions').scrollIntoView({ behavior: 'smooth' })}
            aria-label="Commencer l'aventure et découvrir les actions disponibles"
          >
            <span>Commencer l'aventure</span>
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              aria-hidden="true"
            >
              →
            </motion.span>
          </button>
          
          <button 
            className="btn-secondary"
            onClick={() => document.getElementById('gamification').scrollIntoView({ behavior: 'smooth' })}
            aria-label="En savoir plus sur le système de récompenses"
          >
            En savoir plus
          </button>
        </motion.div>

        <motion.div
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown size={24} aria-hidden="true" />
          <span className="sr-only">Faites défiler vers le bas</span>
        </motion.div>
      </div>

      {/* Floating particles for visual interest */}
      <div className="hero-particles" aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="particle"
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0.3, 1, 0.3]
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              delay: i * 0.5
            }}
            style={{
              left: `${15 + i * 15}%`,
              top: `${50 + Math.random() * 30}%`
            }}
          />
        ))}
      </div>
    </motion.section>
  )
}

export default Hero
