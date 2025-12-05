import { motion } from 'framer-motion'
import { Award, Trophy, Medal, Crown } from 'lucide-react'
import './GamificationPanel.css'

const badges = [
  {
    id: 'beginner',
    name: 'Débutant',
    icon: Medal,
    description: 'Complétez 3 actions',
    color: '#cd7f32'
  },
  {
    id: 'active',
    name: 'Actif',
    icon: Trophy,
    description: 'Complétez 5 actions',
    color: '#c0c0c0'
  },
  {
    id: 'champion',
    name: 'Champion',
    icon: Crown,
    description: 'Atteignez 200 points',
    color: '#ffd700'
  }
]

function GamificationPanel({ userProgress }) {
  const { badges: earnedBadges, level, points } = userProgress

  return (
    <section id="gamification" className="gamification-panel" aria-labelledby="gamification-title">
      <div className="container">
        <h2 id="gamification-title" className="section-title">
          <Award size={32} aria-hidden="true" />
          Vos Récompenses
        </h2>

        <div className="gamification-content">
          <motion.div 
            className="badges-section"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="subsection-title">Badges débloqués</h3>
            <div className="badges-grid">
              {badges.map((badge, index) => {
                const Icon = badge.icon
                const isEarned = earnedBadges.includes(badge.id)
                
                return (
                  <motion.div
                    key={badge.id}
                    className={`badge-card ${isEarned ? 'earned' : 'locked'}`}
                    whileHover={{ scale: isEarned ? 1.1 : 1 }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                  >
                    <div 
                      className="badge-icon"
                      style={{ 
                        backgroundColor: isEarned ? badge.color : '#e5e7eb',
                        color: isEarned ? 'white' : '#9ca3af'
                      }}
                      aria-hidden="true"
                    >
                      <Icon size={32} />
                    </div>
                    <h4 className="badge-name">{badge.name}</h4>
                    <p className="badge-description">{badge.description}</p>
                    {isEarned && (
                      <motion.div 
                        className="badge-checkmark"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 500, damping: 15 }}
                      >
                        ✓
                      </motion.div>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          <motion.div 
            className="leaderboard-section"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="subsection-title">Classement du jour</h3>
            <div className="leaderboard">
              <div className="leaderboard-item current-user">
                <span className="rank">🥇</span>
                <span className="username">Vous</span>
                <span className="user-level">Niv. {level}</span>
                <span className="user-points">{points} pts</span>
              </div>
              <div className="leaderboard-item">
                <span className="rank">🥈</span>
                <span className="username">Marie L.</span>
                <span className="user-level">Niv. 4</span>
                <span className="user-points">180 pts</span>
              </div>
              <div className="leaderboard-item">
                <span className="rank">🥉</span>
                <span className="username">Alex D.</span>
                <span className="user-level">Niv. 3</span>
                <span className="user-points">150 pts</span>
              </div>
              <div className="leaderboard-item">
                <span className="rank">4</span>
                <span className="username">Sophie M.</span>
                <span className="user-level">Niv. 3</span>
                <span className="user-points">120 pts</span>
              </div>
              <div className="leaderboard-item">
                <span className="rank">5</span>
                <span className="username">Thomas R.</span>
                <span className="user-level">Niv. 2</span>
                <span className="user-points">95 pts</span>
              </div>
            </div>
            
            <div className="motivation-message">
              <p>🔥 Continuez ! Vous êtes sur la bonne voie !</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default GamificationPanel
