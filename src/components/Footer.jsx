import { Github, Linkedin, Twitter } from 'lucide-react'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Oh les beaux boutons</h3>
            <p className="footer-description">
              Une plateforme engageante créée pour la Nuit de l'Info 2025
              <br />
              Défi proposé par AJIR - INSA Rouen Normandie
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Navigation</h4>
            <nav aria-label="Navigation pied de page">
              <ul className="footer-links">
                <li><a href="#actions">Actions</a></li>
                <li><a href="#gamification">Récompenses</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Retour en haut</a></li>
              </ul>
            </nav>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Suivez-nous</h4>
            <div className="social-links">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Suivez-nous sur GitHub"
                className="social-link"
              >
                <Github size={24} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Suivez-nous sur LinkedIn"
                className="social-link"
              >
                <Linkedin size={24} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Suivez-nous sur Twitter"
                className="social-link"
              >
                <Twitter size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 Oh les beaux boutons. Créé avec  pour la Nuit de l'Info.</p>
          <p className="accessibility-note">
            <span role="img" aria-label="Accessible">♿</span> 
            Site conçu avec l'accessibilité en priorité
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
