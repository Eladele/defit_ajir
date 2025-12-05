# Oh les beaux boutons 🎯

Une plateforme web interactive et engageante créée pour le défi **"Oh les beaux boutons"** de la Nuit de l'Info 2025, proposé par AJIR - INSA Rouen Normandie.

## 📖 Présentation du Projet

**Defit Ajir** est une application web innovante qui transforme l'engagement social en expérience ludique. Notre objectif est de motiver les utilisateurs à passer à l'action grâce à une interface captivante et un système de gamification complet.

### 🎯 Concept

L'application combine :
- **Design Premium** : Interface moderne avec animations fluides et effets visuels soignés
- **Gamification Complète** : Système de points, niveaux, et badges pour encourager l'engagement
- **Accessibilité Maximale** : Conforme aux normes WCAG pour une utilisation par tous
- **UX Optimale** : Experience utilisateur pensée pour minimiser les frictions

### 💡 Objectif

Créer une plateforme où les utilisateurs sont naturellement incités à s'engager dans des actions positives, tout en vivant une expérience web moderne et agréable. Le système de récompenses et la progression visuelle rendent chaque action gratifiante.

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

## 📱 Guide d'Utilisation de l'Application

### Pour les Utilisateurs Finaux

#### 1️⃣ Page d'Accueil (Hero Section)
- **Découverte** : Vous arrivez sur une page d'accueil accueillante avec un titre engageant
- **Appels à l'Action** : Deux boutons principaux vous invitent à commencer votre parcours :
  - **"Commencer maintenant"** : Lance votre progression
  - **"En savoir plus"** : Donne plus d'informations sur la plateforme

#### 2️⃣ Suivi de Progression (Progress Tracker)
- **Visualisation** : Une barre de progression colorée affiche votre avancement
- **Informations en Temps Réel** :
  - 🎯 **Points totaux** : Cumul de vos points gagnés
  - ⭐ **Niveau actuel** : Votre niveau (monte tous les 100 points)
  - 🏆 **Badges débloqués** : Nombre de badges obtenus

#### 3️⃣ Cartes d'Actions (Action Cards)

Quatre actions sont disponibles, chacune offrant des points :

| Action | Points | Description |
|--------|--------|-------------|
| 💰 **Faire un Don** | 50 pts | Soutenez financièrement la cause |
| 📢 **Partager** | 20 pts | Partagez sur vos réseaux sociaux |
| 👥 **Rejoindre** | 30 pts | Rejoignez la communauté |
| ✍️ **Signer** | 40 pts | Signez la pétition |

**Comment utiliser :**
1. Cliquez sur le bouton d'une action
2. Une animation de validation apparaît instantanément
3. Vos points sont ajoutés automatiquement
4. La carte devient marquée comme "Complétée" ✓
5. Vous ne pouvez compléter chaque action qu'une seule fois

#### 4️⃣ Panneau de Gamification

**Badges à Débloquer :**
- 🥉 **Débutant** : Complétez 3 actions
- 🥈 **Actif** : Complétez 5 actions  
- 🥇 **Champion** : Atteignez 200 points

**Tableau des Leaders :**
- Comparez votre position avec d'autres utilisateurs
- Visualisez les meilleurs scores
- Motivez-vous à grimper dans le classement!

#### 5️⃣ Feedback Visuel

- ✨ **Animations fluides** : Chaque interaction est accompagnée d'animations élégantes
- 🎨 **Changements de couleur** : Les éléments changent de couleur selon votre progression
- 🔔 **Messages de récompense** : Notifications lors du déblocage de badges
- 📊 **Mise à jour en temps réel** : Tous les compteurs se mettent à jour instantanément

### Pour les Développeurs

#### Personnalisation des Actions

Modifiez le fichier `src/components/ActionCards.jsx` pour :
- Ajouter de nouvelles actions
- Changer les valeurs de points
- Personnaliser les icônes et couleurs

#### Système de Points

La logique se trouve dans `src/App.jsx` :
```javascript
// Fonction d'ajout de points
const addPoints = (points, actionId) => {
  // Calcul du niveau : 100 points = 1 niveau
  const newLevel = Math.floor(newPoints / 100) + 1
}
```

#### Badges

Critères de déblocage configurables dans `src/App.jsx` :
- Nombre d'actions pour chaque badge
- Points requis pour le badge "Champion"

### 💡 Conseils d'Utilisation

> [!TIP]
> **Pour maximiser votre score :**
> 1. Commencez par l'action "Faire un Don" (50 points)
> 2. Enchaînez avec "Signer la pétition" (40 points)
> 3. Complétez toutes les actions pour débloquer tous les badges

> [!NOTE]
> **Accessibilité :**
> - Naviguez au clavier avec **Tab** et validez avec **Entrée**
> - Les lecteurs d'écran sont pleinement supportés
> - Le mode à mouvements réduits est disponible dans vos paramètres système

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
