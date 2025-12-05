import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'
import './ProgressTracker.css'

function ProgressTracker({ userProgress }) {
  const { points, level, actionsCompleted } = userProgress
  const pointsToNextLevel = level * 100
  const progressPercentage = ((points % 100) / 100) * 100

  return (
    <section className="progress-tracker" aria-labelledby="progress-title">
      <div className="container">
        <h2 id="progress-title" className="section-title">
          <TrendingUp size={28} aria-hidden="true" />
          Votre Progression
        </h2>

        <div className="progress-grid">
          {/* Level Card */}
          <motion.div
            className="progress-card"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="progress-card-header">
              <span className="progress-label">Niveau</span>
              <motion.span
                className="progress-value"
                key={level}
                initial={{ scale: 1.5, color: '#3b82f6' }}
                animate={{ scale: 1, color: 'inherit' }}
                transition={{ duration: 0.5 }}
              >
                {level}
              </motion.span>
            </div>
            <div className="progress-bar-container" role="progressbar" aria-valuenow={progressPercentage} aria-valuemin="0" aria-valuemax="100" aria-label={`Progression vers le niveau ${level + 1}: ${Math.round(progressPercentage)}%`}>
              <motion.div
                className="progress-bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.8 }}
              />
            </div>
            <p className="progress-sublabel">{points % 100} / {100} points</p>
          </motion.div>

          {/* Points Card */}
          <motion.div
            className="progress-card"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="progress-card-header">
              <span className="progress-label">Points Totaux</span>
              <motion.span
                className="progress-value"
                key={points}
                initial={{ scale: 1.3 }}
                animate={{ scale: 1 }}
              >
                {points}
              </motion.span>
            </div>
            <div className="progress-icon">⭐</div>
            <p className="progress-sublabel">Continue comme ça !</p>
          </motion.div>

          {/* Actions Card */}
          <motion.div
            className="progress-card"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="progress-card-header">
              <span className="progress-label">Actions Réalisées</span>
              <motion.span
                className="progress-value"
                key={actionsCompleted.length}
                initial={{ scale: 1.3 }}
                animate={{ scale: 1 }}
              >
                {actionsCompleted.length}
              </motion.span>
            </div>
            <div className="progress-icon">🎯</div>
            <p className="progress-sublabel">Objectif : 10 actions</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ProgressTracker
