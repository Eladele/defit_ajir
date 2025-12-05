# Oh les beaux boutons 🎯

Une plateforme web interactive et engageante créée pour le défi **"Oh les beaux boutons"** de la Nuit de l'Info 2025, proposé par AJIR - INSA Rouen Normandie.

## 🎨 Caractéristiques principales

### ✨ Expérience Utilisateur (UX)
- **Interface intuitive** : Navigation fluide et claire
- **Design moderne** : Gradients colorés, animations Framer Motion
- **Responsive** : Adapté à tous les appareils (mobile, tablette, desktop)
- **Accessibilité WCAG** : 
  - Navigation clavier complète
  - Labels ARIA appropriés
  - Contrastes de couleurs optimisés
  - Support prefers-reduced-motion
  - Focus visible pour la navigation clavier

### 🎮 Gamification
- **Système de points** : Gagnez des points en réalisant des actions
- **Niveaux progressifs** : Montez de niveau au fur et à mesure
- **Badges à débloquer** :
  - 🥉 Débutant (3 actions)
  - 🥈 Actif (5 actions)
  - 🥇 Champion (200 points)
- **Classement** : Comparez-vous aux autres utilisateurs
- **Feedback visuel** : Animations et messages de récompense

### 🎯 Actions Engageantes
- Faire un don (50 points)
- Partager la cause (20 points)
- Rejoindre la communauté (30 points)
- Signer la pétition (40 points)

### 🎨 Interactivité
- Animations fluides avec Framer Motion
- Micro-interactions sur tous les boutons
- Barre de progression animée
- Particules flottantes pour l'ambiance
- Transitions au scroll

## 🚀 Technologies utilisées

- **React 18** - Framework JavaScript moderne
- **Vite** - Build tool ultra-rapide
- **Framer Motion** - Animations fluides et performantes
- **Lucide React** - Icônes modernes et accessibles
- **CSS3** - Styles personnalisés avec variables CSS

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour la production
npm run build

# Prévisualiser le build
npm run preview
```

## 🌐 Structure du projet

```
src/
├── components/
│   ├── Hero.jsx              # Section d'accueil
│   ├── ProgressTracker.jsx   # Suivi de progression
│   ├── ActionCards.jsx       # Cartes d'actions
│   ├── GamificationPanel.jsx # Badges et classement
│   └── Footer.jsx            # Pied de page
├── App.jsx                   # Composant principal
├── main.jsx                  # Point d'entrée
└── index.css                 # Styles globaux
```

## 🎯 Critères du défi respectés

- ✅ **Fluidité** : Navigation intuitive et sans friction
- ✅ **Simplicité** : Design épuré et messages clairs
- ✅ **Accessibilité** : Normes WCAG respectées
- ✅ **Gamification** : Système complet de points, niveaux et badges
- ✅ **Interactivité** : Animations et micro-interactions partout
- ✅ **Originalité** : Design unique avec expérience engageante
- ✅ **Dark Patterns éthiques** : Encouragement positif sans manipulation

## 🎨 Palette de couleurs

- Primary: `#6366f1` (Indigo)
- Secondary: `#8b5cf6` (Purple)
- Accent: `#ec4899` (Pink)
- Success: `#10b981` (Green)

## 📱 Responsive Design

- Mobile first approach
- Breakpoints: 768px, 968px
- Grid adaptatif
- Touch-friendly (boutons suffisamment grands)

## ♿ Accessibilité

- Labels ARIA sur tous les éléments interactifs
- Navigation clavier complète
- Focus visible
- Texte alternatif pour les icônes
- Contrastes respectant les normes WCAG AA
- Support du mode réduit de mouvement

## 🏆 Déploiement sur Vercel

### Déploiement en un clic

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Eladele/defit_ajir)

### Déploiement manuel

1. **Pousser le code sur GitHub** :
   ```bash
   git add .
   git commit -m "Configuration pour Vercel"
   git push origin main
   ```

2. **Connecter à Vercel** :
   - Allez sur [vercel.com](https://vercel.com)
   - Cliquez sur "Add New Project"
   - Importez votre repository GitHub `Eladele/defit_ajir`

3. **Configuration automatique** :
   - Vercel détecte automatiquement Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **Déployer** :
   - Cliquez sur "Deploy"
   - Votre site sera disponible en quelques minutes !

### Autres plateformes

Le projet peut également être déployé sur :
- Netlify
- GitHub Pages
- Tout service supportant les sites statiques

```bash
npm run build
# Le dossier 'dist' contient les fichiers prêts pour le déploiement
```

### 🔗 Lien de l'application déployée

> [!NOTE]
> Une fois déployé, ajoutez ici le lien : https://votre-projet.vercel.app

## 👥 Équipe

Projet créé pour la Nuit de l'Info 2025 - Défi AJIR

## 📄 Licence

MIT License - Libre d'utilisation pour des projets éducatifs

---

Créé avec ❤️ pour la Nuit de l'Info 2025
