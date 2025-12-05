import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Users, FileText, Share2, CheckCircle } from 'lucide-react'
import './ActionCards.css'

const actions = [
  {
    id: 'donate',
    icon: Heart,
    title: 'Faire un don',
    description: 'Soutenez notre cause avec un don de 5€ ou plus',
    points: 50,
    color: '#ec4899'
  },
  {
    id: 'share',
    icon: Share2,
    title: 'Partager la cause',
    description: 'Partagez notre mission sur vos réseaux sociaux',
    points: 20,
    color: '#3b82f6'
  },
  {
    id: 'join',
    icon: Users,
    title: 'Rejoindre la communauté',
    description: 'Inscrivez-vous à notre newsletter mensuelle',
    points: 30,
    color: '#10b981'
  },
  {
    id: 'petition',
    icon: FileText,
    title: 'Signer la pétition',
    description: 'Ajoutez votre voix pour le changement',
    points: 40,
    color: '#f59e0b'
  }
]

function ActionCards({ addPoints, completedActions }) {
  const [showFeedback, setShowFeedback] = useState(null)

  const handleAction = (actionId, points) => {
    if (completedActions.includes(actionId)) {
      return // Already completed
    }

    addPoints(points, actionId)
    setShowFeedback(actionId)
    
    setTimeout(() => {
      setShowFeedback(null)
    }, 2000)
  }

  return (
    <section id="actions" className="action-cards" aria-labelledby="actions-title">
      <div className="container">
        <h2 id="actions-title" className="section-title">
          Passez à l'action dès maintenant
        </h2>
        <p className="section-subtitle">
          Chaque action compte et vous rapporte des points ! 🚀
        </p>

        <div className="cards-grid">
          {actions.map((action, index) => {
            const Icon = action.icon
            const isCompleted = completedActions.includes(action.id)
            const isFeedbackVisible = showFeedback === action.id

            return (
              <motion.div
                key={action.id}
                className={`action-card ${isCompleted ? 'completed' : ''}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: isCompleted ? 1 : 1.05 }}
              >
                <div className="action-card-header">
                  <div 
                    className="action-icon"
                    style={{ backgroundColor: action.color }}
                    aria-hidden="true"
                  >
                    <Icon size={28} color="white" />
                  </div>
                  <span className="action-points">+{action.points} pts</span>
                </div>

                <h3 className="action-title">{action.title}</h3>
                <p className="action-description">{action.description}</p>

                <button
                  className="action-button"
                  onClick={() => handleAction(action.id, action.points)}
                  disabled={isCompleted}
                  aria-label={isCompleted ? `${action.title} - Déjà réalisé` : `${action.title} - Cliquez pour réaliser cette action`}
                  style={{ 
                    backgroundColor: isCompleted ? '#6b7280' : action.color 
                  }}
                >
                  {isCompleted ? (
                    <>
                      <CheckCircle size={20} />
                      <span>Réalisé !</span>
                    </>
                  ) : (
                    <span>Je participe</span>
                  )}
                </button>

                <AnimatePresence>
                  {isFeedbackVisible && (
                    <motion.div
                      className="action-feedback"
                      initial={{ opacity: 0, scale: 0.8, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: -20 }}
                      aria-live="polite"
                    >
                      🎉 +{action.points} points !
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ActionCards
