import { useState } from 'react'
import Hero from './components/Hero'
import ProgressTracker from './components/ProgressTracker'
import ActionCards from './components/ActionCards'
import GamificationPanel from './components/GamificationPanel'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [userProgress, setUserProgress] = useState({
    points: 0,
    level: 1,
    badges: [],
    actionsCompleted: []
  })

  const addPoints = (points, actionId) => {
    setUserProgress(prev => {
      const newPoints = prev.points + points
      const newLevel = Math.floor(newPoints / 100) + 1
      const actionsCompleted = prev.actionsCompleted.includes(actionId) 
        ? prev.actionsCompleted 
        : [...prev.actionsCompleted, actionId]
      
      // Award badges based on actions
      const badges = [...prev.badges]
      if (actionsCompleted.length >= 3 && !badges.includes('beginner')) {
        badges.push('beginner')
      }
      if (actionsCompleted.length >= 5 && !badges.includes('active')) {
        badges.push('active')
      }
      if (newPoints >= 200 && !badges.includes('champion')) {
        badges.push('champion')
      }

      return {
        points: newPoints,
        level: newLevel,
        badges,
        actionsCompleted
      }
    })
  }

  return (
    <div className="app">
      <Hero />
      <ProgressTracker userProgress={userProgress} />
      <ActionCards addPoints={addPoints} completedActions={userProgress.actionsCompleted} />
      <GamificationPanel userProgress={userProgress} />
      <Footer />
    </div>
  )
}

export default App
